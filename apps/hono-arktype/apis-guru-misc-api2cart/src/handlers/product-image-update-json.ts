import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productImageUpdateJsonHandler = new Hono().put(
  '/product.image.update.json',
  sValidator(
    'query',
    type({
      product_id: 'string',
      'image_name?': 'string',
      'type?': 'string',
      'label?': 'string',
      'position?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      id: 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'hidden?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
