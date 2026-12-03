import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const foodHandler = new Hono()
  .get('/food/branded/barcode.php', sValidator('query', type({ code: 'string' })), (c) => { throw new Error('Not implemented') })
  .get(
    '/food/branded/name.php',
    sValidator(
      'query',
      type({
        name: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/branded/search.php',
    sValidator(
      'query',
      type({
        'allergen?': 'string',
        'brand?': 'string',
        'category?': 'string',
        'country?': 'string',
        'diet?': "'Vegan' | 'Vegetarian' | 'Gluten Free'",
        'ingredient?': 'string',
        'keyword?': 'string',
        'mineral?': 'string',
        'nutrient?': 'string',
        'palm_oil?': 'string',
        'trace?': 'string',
        'vitamin?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/food/ingredient/search.php',
    sValidator(
      'query',
      type({
        find: 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('1 | 2 | 3'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
