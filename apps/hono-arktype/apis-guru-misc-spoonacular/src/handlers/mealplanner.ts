import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const mealplannerHandler = new Hono()
  .get(
    '/mealplanner/generate',
    sValidator(
      'query',
      type({
        'timeFrame?': 'string',
        'targetCalories?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'diet?': 'string',
        'exclude?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/day/:date',
    sValidator('param', type({ username: 'string', date: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/items',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    sValidator(
      'json',
      type({
        date: 'number',
        position: 'number.integer',
        slot: 'number.integer',
        type: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        value: type({
          ingredients: type(
            type(
              type({
                name: type('string').narrow(
                  (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
                ),
              }),
            ).array(),
          )
            .and(type('unknown[] >= 0'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        }),
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/items/:id',
    sValidator(
      'param',
      type({
        username: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/shopping-list',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/items',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    sValidator(
      'json',
      type({
        aisle: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        item: type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        parse: 'boolean',
      }).describe(''),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/shopping-list/items/:id',
    sValidator(
      'param',
      type({
        username: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/shopping-list/:start-date/:end-date',
    sValidator('param', type({ username: 'string', 'start-date': 'string', 'end-date': 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/mealplanner/:username/templates',
    sValidator('param', type({ username: 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      type({
        username: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/mealplanner/:username/templates/:id',
    sValidator(
      'param',
      type({
        username: 'string',
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/mealplanner/:username/week/:start-date',
    sValidator('param', type({ username: 'string', 'start-date': 'string' })),
    sValidator('query', type({ hash: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
