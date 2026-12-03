import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  sValidator(
    'param',
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  ),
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
