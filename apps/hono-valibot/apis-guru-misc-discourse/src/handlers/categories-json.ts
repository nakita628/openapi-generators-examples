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
        allow_badges: v.optional(v.boolean()),
        color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['49d9e9'] }))),
        form_template_ids: v.optional(v.array(v.any())),
        name: v.string(),
        parent_category_id: v.optional(v.pipe(v.number(), v.integer())),
        permissions: v.optional(
          v.partial(
            v.looseObject({
              everyone: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
              staff: v.pipe(v.number(), v.integer()),
            }),
          ),
        ),
        search_priority: v.optional(v.pipe(v.number(), v.integer())),
        slug: v.optional(v.string()),
        text_color: v.optional(v.pipe(v.string(), v.metadata({ examples: ['f0fcfd'] }))),
        topic_featured_links_allowed: v.optional(v.boolean()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
