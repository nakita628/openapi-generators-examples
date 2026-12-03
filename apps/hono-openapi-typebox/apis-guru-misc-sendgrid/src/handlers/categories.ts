import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { CategoryStatsSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      category: Type.String({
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
                toStandardSchemaV1(
                  Type.Object({
                    errors: Type.Optional(
                      Type.Array(
                        Type.Object({
                          field: Type.String(),
                          message: Type.String({
                            description:
                              'A message explaining why your categories could not be retrieved.',
                          }),
                        }),
                        { description: 'The error returned.' },
                      ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '50' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          category: Type.Optional(Type.String()),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(Type.Array(CategoryStatsSchema))),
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
      toStandardSchemaV1(
        Type.Object({
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          categories: Type.String(),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '500' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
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
              schema: resolver(toStandardSchemaV1(CategoryStatsSchema)),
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
      toStandardSchemaV1(
        Type.Object({
          sort_by_metric: Type.Optional(Type.String({ default: 'delivered' })),
          sort_by_direction: Type.Optional(
            Type.Union([Type.Literal('desc'), Type.Literal('asc')], { default: 'desc' }),
          ),
          start_date: Type.String(),
          end_date: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '5' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          aggregated_by: Type.Optional(
            Type.Union([Type.Literal('day'), Type.Literal('week'), Type.Literal('month')]),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'on-behalf-of': Type.Optional(
            Type.String({
              default:
                "The subuser's username. This header generates the API call as if the subuser account was making the call.",
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
