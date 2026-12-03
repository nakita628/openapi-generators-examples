import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
              type(
                type({
                  'date?': type('string').describe('The date that the statistics were gathered.'),
                  'stats?': type(
                    type({
                      'metrics?': AdvancedStatsClicksSchema,
                      'name?': type('string').describe('The name of the specific segmentation.'),
                      'type?': type('string').describe('The type of segmentation.'),
                    }),
                  )
                    .array()
                    .describe('The list of statistics.'),
                }),
              ).array(),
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
    type({
      'browsers?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': "'day' | 'week' | 'month'",
      start_date: 'string',
      'end_date?': 'string',
    }),
  ),
  validator('header', type({ 'on-behalf-of?': 'string' })),
  (c) => { throw new Error('Not implemented') },
)
