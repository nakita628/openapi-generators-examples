import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
import { ArticleWithCountTypeSchema } from '../components'

export const mostemailedHandler = new Hono().get(
  '/mostemailed/:section/:time-period.json',
  describeRoute({
    description: '',
    operationId: 'GET_mostemailed-section-time-period-json',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(Schema.Array(ArticleWithCountTypeSchema)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  num_results: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                  results: Schema.optionalKey(Schema.Array(ArticleWithCountTypeSchema)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: 'An array of Articles',
      },
      '400': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: {
                  copyright: 'Copyright (c) 2016 The New York Times Company.  All Rights Reserved.',
                  errors: ["Param 'period' is invalid."],
                  results: [],
                  status: 'ERROR',
                },
              },
            },
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  errors: Schema.optionalKey(Schema.Array(Schema.String)),
                  results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
          'application/xml': {
            schema: resolver(
              Schema.toStandardSchemaV1(
                Schema.Struct({
                  copyright: Schema.optionalKey(Schema.String),
                  errors: Schema.optionalKey(Schema.Array(Schema.String)),
                  results: Schema.optionalKey(Schema.Array(Schema.Unknown)),
                  status: Schema.optionalKey(Schema.String),
                }),
              ),
            ),
          },
        },
        description: '',
      },
      '403': {
        content: {
          'application/json': { schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))) },
          'application/xml': {
            examples: { response: { value: '<h1>Developer Over Qps</h1>' } },
            schema: resolver(Schema.toStandardSchemaV1(Schema.Struct({}))),
          },
        },
        description: '',
      },
    },
    security: [{ 'api-key': [] }],
    summary: 'Most Emailed by Section & Time Period',
  }),
  validator(
    'param',
    Schema.toStandardSchemaV1(
      Schema.Struct({
        section: Schema.Literals([
          'Arts',
          'Automobiles',
          'Blogs',
          'Books',
          'Business Day',
          'Education',
          'Fashion & Style',
          'Food',
          'Health',
          'Job Market',
          'Magazine',
          'membercenter',
          'Movies',
          'Multimedia',
          'N.Y.%20%2F%20Region',
          'NYT Now',
          'Obituaries',
          'Open',
          'Opinion',
          'Public Editor',
          'Real Estate',
          'Science',
          'Sports',
          'Style',
          'Sunday Review',
          'T Magazine',
          'Technology',
          'The Upshot',
          'Theater',
          'Times Insider',
          'Today’s Paper',
          'Travel',
          'U.S.',
          'World',
          'Your Money',
          'all-sections',
        ]),
        'time-period': Schema.Literals(['1', '7', '30']),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
