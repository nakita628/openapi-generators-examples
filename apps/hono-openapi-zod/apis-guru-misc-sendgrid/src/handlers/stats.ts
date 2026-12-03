import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { StatsAdvancedGlobalStatsSchema } from '../components'

export const statsHandler = new Hono().get(
  '/stats',
  describeRoute({
    description:
      '**This endpoint allows you to retrieve all of your global email statistics between a given date range.**\n\nParent accounts will see aggregated stats for their account and all subuser accounts. Subuser accounts will only see their own stats.',
    operationId: 'GET_stats',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  {
                    date: '2015-11-03',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-04',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-05',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-06',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-07',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-08',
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
                      },
                    ],
                  },
                  {
                    date: '2015-11-09',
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
                      },
                    ],
                  },
                ],
              },
            },
            schema: resolver(
              z.array(
                z.object({
                  date: z.string().meta({ description: 'The date the stats were gathered.' }),
                  stats: z
                    .array(z.object({ metrics: StatsAdvancedGlobalStatsSchema.exactOptional() }))
                    .meta({ description: 'The individual email activity stats.' }),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ Authorization: [] }],
    summary: 'Retrieve global email statistics',
    tags: ['Stats'],
  }),
  validator(
    'query',
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
      start_date: z.string(),
      end_date: z.string().exactOptional(),
    }),
  ),
  validator(
    'header',
    z.object({
      'on-behalf-of': z
        .string()
        .default(
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        )
        .exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
