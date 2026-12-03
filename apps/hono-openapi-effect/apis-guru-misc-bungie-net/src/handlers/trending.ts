import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema, SchemaTransformation } from 'effect'
import {
  SearchResultOfTrendingEntrySchema,
  TrendingTrendingCategoriesSchema,
  TrendingTrendingDetailSchema,
} from '../components'

export const trendingHandler = new Hono()
  .get(
    '/Trending/Categories/',
    describeRoute({
      deprecated: false,
      description:
        'Returns trending items for Bungie.net, collapsed into the first page of items per category. For pagination within a category, call GetTrendingCategory.',
      operationId: 'Trending.GetTrendingCategories',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(TrendingTrendingCategoriesSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Trending'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Categories/:categoryId/:pageNumber/',
    describeRoute({
      deprecated: false,
      description: 'Returns paginated lists of trending items for a category.',
      operationId: 'Trending.GetTrendingCategory',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(SearchResultOfTrendingEntrySchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Trending'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          categoryId: Schema.String,
          pageNumber: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Trending/Details/:trendingEntryType/:identifier/',
    describeRoute({
      deprecated: false,
      description:
        'Returns the detailed results for a specific trending entry. Note that trending entries are uniquely identified by a combination of *both* the TrendingEntryType *and* the identifier: the identifier alone is not guaranteed to be globally unique.',
      operationId: 'Trending.GetTrendingEntryDetail',
      responses: {
        '200': {
          content: {
            '*/*': {
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    DetailedErrorTrace: Schema.optionalKey(Schema.String),
                    ErrorCode: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                    ErrorStatus: Schema.optionalKey(Schema.String),
                    Message: Schema.optionalKey(Schema.String),
                    MessageData: Schema.optionalKey(Schema.Record(Schema.String, Schema.String)),
                    Response: Schema.optionalKey(TrendingTrendingDetailSchema),
                    ThrottleSeconds: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
                  }),
                ),
              ),
            },
          },
          description:
            'Look at the Response property for more information about the nature of this response',
        },
      },
      tags: ['Trending'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          identifier: Schema.String,
          trendingEntryType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
