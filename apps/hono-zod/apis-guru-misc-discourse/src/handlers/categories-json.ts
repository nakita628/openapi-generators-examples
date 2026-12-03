import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const categoriesJsonHandler = new Hono()
  .get(
    '/categories.json',
    sValidator(
      'query',
      z.object({ include_subcategories: z.stringbool().pipe(z.literal(true)).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/categories.json',
    sValidator(
      'json',
      z.strictObject({
        allow_badges: z.boolean().exactOptional(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        form_template_ids: z.array(z.any()).exactOptional(),
        name: z.string(),
        parent_category_id: z.int().exactOptional(),
        permissions: z
          .looseObject({
            everyone: z
              .int()
              .meta({ examples: [1] })
              .exactOptional(),
            staff: z.int().exactOptional(),
          })
          .exactOptional(),
        search_priority: z.int().exactOptional(),
        slug: z.string().exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
