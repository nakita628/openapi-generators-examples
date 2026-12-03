import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const productAttributeValueSetJsonHandler = new Hono().post(
  '/product.attribute.value.set.json',
  sValidator(
    'query',
    type({
      product_id: 'string',
      'attribute_id?': 'string',
      'attribute_group_id?': 'string',
      'attribute_name?': 'string',
      'value?': 'string',
      'value_id?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'lang_id?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
