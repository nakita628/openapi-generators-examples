import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema, SchemaTransformation } from 'effect'
import { TopXSchema } from '../components'

export const taxonomyHandler = new Hono()
  .post(
    '/taxonomy/attractions',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destId: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                '**unique numeric identifier** of the destination in which to search for attractions',
            }),
          ),
          sortOrder: Schema.optionalKey(
            Schema.Literals([
              'SEO_PUBLISHED_DATE_D',
              'SEO_PUBLISHED_DATE_A',
              'SEO_REVIEW_AVG_RATING_D',
              'SEO_REVIEW_AVG_RATING_A',
              'SEO_ALPHABETICAL',
            ]).annotate({
              description:
                '**sort order** in which to return the results that is *one of*:\n  * `"SEO_PUBLISHED_DATE_D"`: publish date (descending)\n  * `"SEO_PUBLISHED_DATE_A"`: publish date (ascending)\n  * `"SEO_REVIEW_AVG_RATING_D"`: traveler rating (high→low)\n  * `"SEO_REVIEW_AVG_RATING_A"`: traveler rating (low→high)\n  * `"SEO_ALPHABETICAL"`: alphabetical (A→Z)\n',
            }),
          ),
          topX: Schema.optionalKey(TopXSchema),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/categories',
    sValidator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          destId: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/taxonomy/destinations',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'accept-language': Schema.String.annotate({ jsonSchemaExamples: ['en-US'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
