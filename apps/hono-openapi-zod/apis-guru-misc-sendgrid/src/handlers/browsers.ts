import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AdvancedStatsClicksSchema } from '../components'

export const browsersHandler = new Hono().get(
  '/browsers/stats',
  describeRoute({
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by browser type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    operationId: 'GET_browsers-stats',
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
                      { metrics: { clicks: 0, unique_clicks: 0 }, name: 'Chrome', type: 'browser' },
                      {
                        metrics: { clicks: 1, unique_clicks: 1 },
                        name: 'Firefox',
                        type: 'browser',
                      },
                    ],
                  },
                  {
                    date: '2014-10-02',
                    stats: [
                      { metrics: { clicks: 0, unique_clicks: 0 }, name: 'Chrome', type: 'browser' },
                      {
                        metrics: { clicks: 1, unique_clicks: 1 },
                        name: 'Firefox',
                        type: 'browser',
                      },
                    ],
                  },
                ],
              },
            },
            schema: resolver(
              z.array(
                z.object({
                  date: z
                    .string()
                    .meta({ description: 'The date that the statistics were gathered.' })
                    .exactOptional(),
                  stats: z
                    .array(
                      z.object({
                        metrics: AdvancedStatsClicksSchema.exactOptional(),
                        name: z
                          .string()
                          .meta({ description: 'The name of the specific segmentation.' })
                          .exactOptional(),
                        type: z
                          .string()
                          .meta({ description: 'The type of segmentation.' })
                          .exactOptional(),
                      }),
                    )
                    .meta({ description: 'The list of statistics.' })
                    .exactOptional(),
                }),
              ),
            ),
          },
        },
        description: '',
      },
    },
    security: [{ Authorization: [] }],
    summary: 'Retrieve email statistics by browser.',
    tags: ['Stats'],
  }),
  validator(
    'query',
    z.object({
      browsers: z.string().exactOptional(),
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
