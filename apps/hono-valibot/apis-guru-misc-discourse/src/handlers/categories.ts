import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  sValidator(
    'param',
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  ),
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
