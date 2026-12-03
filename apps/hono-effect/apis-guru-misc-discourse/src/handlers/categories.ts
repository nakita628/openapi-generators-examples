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
          allow_badges: Schema.optionalKey(Schema.Boolean),
          color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['49d9e9'] })),
          form_template_ids: Schema.optionalKey(Schema.Array(Schema.Unknown)),
          name: Schema.String,
          parent_category_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          permissions: Schema.optionalKey(
            Schema.Struct({
              everyone: Schema.optionalKey(
                Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1] }),
              ),
              staff: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
            }),
          ),
          search_priority: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          slug: Schema.optionalKey(Schema.String),
          text_color: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['f0fcfd'] }),
          ),
          topic_featured_links_allowed: Schema.optionalKey(Schema.Boolean),
        }),
        [Schema.Record(Schema.String, Schema.Unknown)],
      ).check(
        Schema.makeFilter((input) =>
          Object.keys(input).every((key) =>
            [
              'allow_badges',
              'color',
              'form_template_ids',
              'name',
              'parent_category_id',
              'permissions',
              'search_priority',
              'slug',
              'text_color',
              'topic_featured_links_allowed',
            ].includes(key),
          ),
        ),
      ),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
