import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  tbValidator(
    'param',
    Type.Object({
      id: Codec(
        Type.Refine(
          Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
          (value) => Number.isSafeInteger(Number(value)),
          () => 'must be a safe integer',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    }),
  ),
  tbValidator(
    'json',
    Type.Object(
      {
        name: Type.String(),
        color: Type.Optional(Type.String({ examples: ['49d9e9'] })),
        text_color: Type.Optional(Type.String({ examples: ['f0fcfd'] })),
        style_type: Type.Optional(Type.String()),
        emoji: Type.Optional(Type.String()),
        icon: Type.Optional(Type.String()),
        parent_category_id: Type.Optional(Type.Integer()),
        allow_badges: Type.Optional(Type.Boolean()),
        slug: Type.Optional(Type.String()),
        topic_featured_links_allowed: Type.Optional(Type.Boolean()),
        permissions: Type.Optional(
          Type.Object({
            everyone: Type.Optional(Type.Integer({ examples: [1] })),
            staff: Type.Optional(Type.Integer()),
          }),
        ),
        search_priority: Type.Optional(Type.Integer()),
        form_template_ids: Type.Optional(Type.Array(Type.Any())),
        category_localizations: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(
                Type.Integer({
                  description:
                    'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                }),
              ),
              locale: Type.String({
                description:
                  "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
              }),
              name: Type.String({
                description: 'The name of the category in the specified locale.',
              }),
              description: Type.Optional(
                Type.String({
                  description: 'The description excerpt of the category in the\nspecified locale.',
                }),
              ),
            }),
          ),
        ),
      },
      { additionalProperties: false },
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
