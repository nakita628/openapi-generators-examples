import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { CategorySchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    sValidator(
      'query',
      type({
        'perPage?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 100'),
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
      }),
    ),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories',
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    sValidator('json', type(CategorySchema).and('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/categories/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    sValidator('json', CategorySchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/categories/:slug',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/:slug/docs',
    sValidator('param', type({ slug: 'string' })),
    sValidator('header', type({ 'x-readme-version?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
