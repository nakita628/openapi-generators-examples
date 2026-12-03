import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
              v.array(
                v.partial(
                  v.object({
                    date: v.pipe(
                      v.string(),
                      v.description('The date that the statistics were gathered.'),
                    ),
                    stats: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            metrics: AdvancedStatsClicksSchema,
                            name: v.pipe(
                              v.string(),
                              v.description('The name of the specific segmentation.'),
                            ),
                            type: v.pipe(v.string(), v.description('The type of segmentation.')),
                          }),
                        ),
                      ),
                      v.description('The list of statistics.'),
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
    summary: 'Retrieve email statistics by browser.',
    tags: ['Stats'],
  }),
  validator(
    'query',
    v.object({
      browsers: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
      start_date: v.string(),
      end_date: v.optional(v.string()),
    }),
  ),
  validator(
    'header',
    v.object({
      'on-behalf-of': v.optional(
        v.string(),
        "The subuser's username. This header generates the API call as if the subuser account was making the call.",
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
