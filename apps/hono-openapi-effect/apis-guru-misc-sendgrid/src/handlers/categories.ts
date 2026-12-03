import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { CategoryStatsSchema } from '../components'

export const categoriesHandler = new Hono()
  .get(
    '/categories',
    describeRoute({
      description: '**This endpoint allows you to retrieve a list of all of your categories.**',
      operationId: 'GET_categories',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: { value: [{ category: 'category 1' }, { category: 'category 2' }] },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      category: Schema.String.annotate({
                        description: 'A category used to group emails by broad topic.',
                      }),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
        '400': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { errors: [{ field: 'sort_by', message: 'invalid sort value' }] },
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Struct({
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          field: Schema.String,
                          message: Schema.String.annotate({
                            description:
                              'A message explaining why your categories could not be retrieved.',
                          }),
                        }),
                      ).annotate({ description: 'The error returned.' }),
                    ),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve all categories',
      tags: ['Categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
          category: Schema.optionalKey(Schema.String),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve all of your email statistics for each of your categories.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
      operationId: 'GET_categories-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2015-10-01',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'docs',
                          type: 'category',
                        },
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'mattscategory',
                          type: 'category',
                        },
                      ],
                    },
                    {
                      date: '2015-11-01',
                      stats: [
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'docs',
                          type: 'category',
                        },
                        {
                          metrics: {
                            blocks: 0,
                            bounce_drops: 0,
                            bounces: 0,
                            clicks: 0,
                            deferred: 0,
                            delivered: 0,
                            invalid_emails: 0,
                            opens: 0,
                            processed: 0,
                            requests: 0,
                            spam_report_drops: 0,
                            spam_reports: 0,
                            unique_clicks: 0,
                            unique_opens: 0,
                            unsubscribe_drops: 0,
                            unsubscribes: 0,
                          },
                          name: 'mattscategory',
                          type: 'category',
                        },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(CategoryStatsSchema))),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve Email Statistics for Categories',
      tags: ['Categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          categories: Schema.String,
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt(), Schema.isLessThanOrEqualTo(500))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(500))),
          offset: Schema.optionalKey(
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
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/categories/stats/sums',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve the total sum of each email statistic for every category over the given date range.**\n\nIf you do not define any query parameters, this endpoint will return a sum for each category in groups of 10.',
      operationId: 'GET_categories-stats-sums',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    date: '2015-01-01',
                    stats: [
                      {
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 20,
                          deferred: 0,
                          delivered: 20,
                          invalid_emails: 0,
                          opens: 20,
                          processed: 0,
                          requests: 20,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 20,
                          unique_opens: 20,
                          unsubscribe_drops: 0,
                          unsubscribes: 20,
                        },
                        name: 'cat1',
                        type: 'category',
                      },
                      {
                        metrics: {
                          blocks: 1,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 19,
                          deferred: 0,
                          delivered: 19,
                          invalid_emails: 0,
                          opens: 19,
                          processed: 0,
                          requests: 20,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 19,
                          unique_opens: 19,
                          unsubscribe_drops: 0,
                          unsubscribes: 19,
                        },
                        name: 'cat2',
                        type: 'category',
                      },
                      {
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 5,
                          deferred: 0,
                          delivered: 5,
                          invalid_emails: 0,
                          opens: 5,
                          processed: 0,
                          requests: 5,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 5,
                          unique_opens: 5,
                          unsubscribe_drops: 0,
                          unsubscribes: 5,
                        },
                        name: 'cat3',
                        type: 'category',
                      },
                      {
                        metrics: {
                          blocks: 0,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 6,
                          deferred: 0,
                          delivered: 5,
                          invalid_emails: 0,
                          opens: 6,
                          processed: 0,
                          requests: 5,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 5,
                          unique_opens: 5,
                          unsubscribe_drops: 0,
                          unsubscribes: 6,
                        },
                        name: 'cat4',
                        type: 'category',
                      },
                      {
                        metrics: {
                          blocks: 10,
                          bounce_drops: 0,
                          bounces: 0,
                          clicks: 0,
                          deferred: 0,
                          delivered: 0,
                          invalid_emails: 0,
                          opens: 0,
                          processed: 0,
                          requests: 10,
                          spam_report_drops: 0,
                          spam_reports: 0,
                          unique_clicks: 0,
                          unique_opens: 0,
                          unsubscribe_drops: 0,
                          unsubscribes: 0,
                        },
                        name: 'cat5',
                        type: 'category',
                      },
                    ],
                  },
                },
              },
              schema: resolver(Schema.toStandardSchemaV1(CategoryStatsSchema)),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary:
        'Retrieve sums of email stats for each category [Needs: Stats object defined, has category ID?]',
      tags: ['Categories'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sort_by_metric: Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('delivered')),
          ),
          sort_by_direction: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefaultType(Effect.succeed('desc')),
          ),
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
          limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(5))),
          offset: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
          aggregated_by: Schema.optionalKey(Schema.Literals(['day', 'week', 'month'])),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'on-behalf-of': Schema.String.pipe(
            Schema.withDecodingDefaultType(
              Effect.succeed(
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
