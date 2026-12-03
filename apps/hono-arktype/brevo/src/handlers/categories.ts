import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      type({
        'limit?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
        'offset?': type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
        'sort?': "'asc' | 'desc'",
        'ids?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'name?': 'string',
        'modifiedSince?': 'string',
        'createdSince?': 'string',
        'isDeleted?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator(
      'json',
      type({
        'deletedAt?': type('string').describe(
          "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
        ),
        id: type('string').describe('Unique Category ID as saved in the shop\n'),
        'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
        'name?': type('string').describe(
          '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
        ),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing category in the same request (updateEnabled = true)',
        ),
        'url?': type('string').describe('URL to the category'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories/batch',
    sValidator(
      'json',
      type({
        categories: type(
          type({
            'deletedAt?': type('string').describe(
              "UTC date-time (YYYY-MM-DDTHH:mm:ss.SSSZ) of the category deleted from the shop's database",
            ),
            id: type('string').describe('Unique Category ID as saved in the shop\n'),
            'isDeleted?': type('boolean').describe("category deleted from the shop's database"),
            'name?': type('string').describe(
              '**Mandatory in case of creation**. Name of the Category, as displayed in the shop\n',
            ),
            'url?': type('string').describe('URL to the category'),
          }),
        )
          .array()
          .describe('array of categories objects'),
        'updateEnabled?': type('boolean').describe(
          'Facilitate to update the existing categories in the same request (updateEnabled = true)',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/categories/:id', sValidator('param', type({ id: 'string' })), (c) => { throw new Error('Not implemented') })
