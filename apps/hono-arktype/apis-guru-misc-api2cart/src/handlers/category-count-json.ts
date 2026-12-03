import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoryCountJsonHandler = new Hono().get(
  '/category.count.json',
  sValidator(
    'query',
    type({
      'parent_id?': 'string',
      'store_id?': 'string',
      'lang_id?': 'string',
      'created_from?': 'string',
      'created_to?': 'string',
      'modified_from?': 'string',
      'modified_to?': 'string',
      'avail?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
