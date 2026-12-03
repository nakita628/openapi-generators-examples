import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import { AdvancedStatsOpensSchema } from '../components'

export const clientsHandler = new Hono()
  .get(
    '/clients/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2014-10-01',
                      stats: [
                        { metrics: { opens: 1, unique_opens: 1 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                    {
                      date: '2014-10-02',
                      stats: [
                        { metrics: { opens: 0, unique_opens: 0 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The date that the statistics were gathered.',
                        }),
                      ),
                      stats: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            metrics: Schema.optionalKey(AdvancedStatsOpensSchema),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the specific segmentation.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The type of segmentation.' }),
                            ),
                          }),
                        ).annotate({ description: 'The list of statistics.' }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve email statistics by client type.',
      tags: ['Stats'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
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
    '/clients/:client_type/stats',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your email statistics segmented by a specific client type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Client Types\n- phone\n- tablet\n- webmail\n- desktop\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
      operationId: 'GET_clients-client_type-stats',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: [
                    {
                      date: '2014-10-01',
                      stats: [
                        { metrics: { opens: 1, unique_opens: 1 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                    {
                      date: '2014-10-02',
                      stats: [
                        { metrics: { opens: 0, unique_opens: 0 }, name: 'Gmail', type: 'client' },
                      ],
                    },
                  ],
                },
              },
              schema: resolver(
                Schema.toStandardSchemaV1(
                  Schema.Array(
                    Schema.Struct({
                      date: Schema.optionalKey(
                        Schema.String.annotate({
                          description: 'The date that the statistics were gathered.',
                        }),
                      ),
                      stats: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            metrics: Schema.optionalKey(AdvancedStatsOpensSchema),
                            name: Schema.optionalKey(
                              Schema.String.annotate({
                                description: 'The name of the specific segmentation.',
                              }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ description: 'The type of segmentation.' }),
                            ),
                          }),
                        ).annotate({ description: 'The list of statistics.' }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Retrieve stats by a specific client type.',
      tags: ['Stats'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ client_type: Schema.Literals(['phone', 'tablet', 'webmail', 'desktop']) }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          start_date: Schema.String,
          end_date: Schema.optionalKey(Schema.String),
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
