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
        name: z.string(),
        color: z
          .string()
          .meta({ examples: ['49d9e9'] })
          .exactOptional(),
        text_color: z
          .string()
          .meta({ examples: ['f0fcfd'] })
          .exactOptional(),
        style_type: z.string().exactOptional(),
        emoji: z.string().exactOptional(),
        icon: z.string().exactOptional(),
        parent_category_id: z.int().exactOptional(),
        allow_badges: z.boolean().exactOptional(),
        slug: z.string().exactOptional(),
        topic_featured_links_allowed: z.boolean().exactOptional(),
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
        form_template_ids: z.array(z.any()).exactOptional(),
        category_localizations: z
          .array(
            z.object({
              id: z
                .int()
                .meta({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                })
                .exactOptional(),
              locale: z
                .string()
                .meta({
                  description:
                    "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                }),
              name: z
                .string()
                .meta({ description: 'The name of the category in the specified locale.' }),
              description: z
                .string()
                .meta({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
