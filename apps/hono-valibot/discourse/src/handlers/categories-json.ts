import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    sValidator(
      'query',
      v.partial(
        v.object({
          include_subcategories: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            v.literal(true),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories.json',
    sValidator(
      'json',
      v.strictObject({
        name: v.string(),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        style_type: v.optional(v.string()),
        emoji: v.optional(v.string()),
        icon: v.optional(v.string()),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        allow_badges: v.optional(v.boolean()),
        slug: v.optional(v.string()),
        topic_featured_links_allowed: v.optional(v.boolean()),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        form_template_ids: v.optional(v.array(v.any())),
        category_localizations: v.optional(
          v.array(
            v.object({
              id: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                  ),
                ),
              ),
              locale: v.pipe(
                v.string(),
                v.description(
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                ),
              ),
              name: v.pipe(
                v.string(),
                v.description('The name of the category in the specified locale.'),
              ),
              description: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The description excerpt of the category in the\nspecified locale.',
                  ),
                ),
              ),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
