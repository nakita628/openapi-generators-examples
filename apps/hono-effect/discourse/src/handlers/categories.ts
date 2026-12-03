import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'

export const categoriesHandler = new Hono().put(
  '/categories/:id.json',
  sValidator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      }),
    ),
  ),
  sValidator(
    'json',
    Schema.toStandardSchemaV1(
      Schema.StructWithRest(
        Schema.Struct({
          name: Schema.String,
          color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
          text_color: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] }),
          ),
          style_type: Schema.optionalKey(Schema.String),
          emoji: Schema.optionalKey(Schema.String),
          icon: Schema.optionalKey(Schema.String),
          parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          allow_badges: Schema.optionalKey(Schema.Boolean),
          slug: Schema.optionalKey(Schema.String),
          topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
          permissions: Schema.optionalKey(
            Schema.Struct({
              everyone: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          category_localizations: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description:
                      'The unique identifier for an existing localization.\nMust be included otherwise the record will be deleted.',
                  }),
                ),
                locale: Schema.String.annotate({
                  description:
                    "The locale for the localization, e.g., 'en',\n'zh_CN'. Locale should be in the list of SiteSetting.content_localization_supported_locales.",
                }),
                name: Schema.String.annotate({
                  description: 'The name of the category in the specified locale.',
                }),
                description: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'The description excerpt of the category in the\nspecified locale.',
                  }),
                ),
              }),
            ),
          ),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'name',
              'color',
              'text_color',
              'style_type',
              'emoji',
              'icon',
              'parent_category_id',
              'allow_badges',
              'slug',
              'topic_featured_links_allowed',
              'permissions',
              'search_priority',
              'form_template_ids',
              'category_localizations',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
