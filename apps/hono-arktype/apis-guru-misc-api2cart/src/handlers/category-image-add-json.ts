import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryImageAddJsonHandler = new Hono().post(
  '/category.image.add.json',
  sValidator(
    'query',
    type({
      category_id: 'string',
      image_name: 'string',
      url: 'string',
      'label?': 'string',
      'mime?': 'string',
      type: "'base' | 'thumbnail'",
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
