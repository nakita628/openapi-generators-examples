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
      name: 'string',
      'color?': 'string',
      'text_color?': 'string',
      'style_type?': 'string',
      'emoji?': 'string',
      'icon?': 'string',
      'parent_category_id?': 'number.integer',
      'allow_badges?': 'boolean',
      'slug?': 'string',
      'topic_featured_links_allowed?': 'boolean',
      'permissions?': type({
        'everyone?': 'number.integer',
        'staff?': 'number.integer',
        '+': 'delete',
      }),
      'search_priority?': 'number.integer',
      'form_template_ids?': 'unknown[]',
      'category_localizations?': type(
        type({
          'id?': type('number.integer').describe(
            'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
          ),
          locale: type('string').describe(
            "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
          ),
          name: type('string').describe('The name of the category in the specified locale.'),
          'description?': type('string').describe(
            'The description excerpt of the category in the\nspecified locale.',
          ),
        }),
      ).array(),
      '+': 'reject',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
