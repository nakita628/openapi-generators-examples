import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryUpdateJsonHandler = new Hono().put(
  '/category.update.json',
  sValidator(
    'query',
    type({
      id: 'string',
      'name?': 'string',
      'parent_id?': 'string',
      'stores_ids?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sort_order?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'modified_time?': 'string',
      'description?': 'string',
      'meta_title?': 'string',
      'meta_description?': 'string',
      'meta_keywords?': 'string',
      'seo_url?': 'string',
      'lang_id?': 'string',
      'store_id?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
