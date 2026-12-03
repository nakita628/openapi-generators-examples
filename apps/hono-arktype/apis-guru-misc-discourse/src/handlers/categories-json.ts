import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    sValidator(
      'query',
      type({
        'include_subcategories?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i)
          .pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data))
          .to('true'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories.json',
    sValidator(
      'json',
      type({
        'allow_badges?': 'boolean',
        'color?': 'string',
        'form_template_ids?': 'unknown[]',
        name: 'string',
        'parent_category_id?': 'number.integer',
        'permissions?': type({
          'everyone?': 'number.integer',
          'staff?': 'number.integer',
          '+': 'delete',
        }),
        'search_priority?': 'number.integer',
        'slug?': 'string',
        'text_color?': 'string',
        'topic_featured_links_allowed?': 'boolean',
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
