import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { AdvancedStatsClicksOpensSchema } from '../components'

export const geoHandler = new Hono().get(
  '/geo/stats',
  describeRoute({
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by country and state/province.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [User Guide](https://sendgrid.com/docs/User_Guide/Statistics/index.html).',
    operationId: 'GET_geo-stats',
    responses: {
      '200': {
        content: {
          'application/json': {
            examples: {
              response: {
                value: [
                  {
                    date: '2015-10-11',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-12',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-13',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-14',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-15',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-16',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-17',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-18',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-19',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-20',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-21',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 1, unique_clicks: 0, unique_opens: 1 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-22',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-23',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-24',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-25',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-26',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-27',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-28',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-29',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-30',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-10-31',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-01',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-02',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-03',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-04',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-05',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-06',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-07',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-08',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-09',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
                      },
                    ],
                  },
                  {
                    date: '2015-11-10',
                    stats: [
                      {
                        metrics: { clicks: 0, opens: 0, unique_clicks: 0, unique_opens: 0 },
                        name: 'TX',
                        type: 'province',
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
                            metrics: AdvancedStatsClicksOpensSchema,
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
    summary: 'Retrieve email statistics by country and state/province.',
    tags: ['Stats'],
  }),
  validator(
    'query',
    v.object({
      country: v.optional(v.picklist(['US', 'CA'])),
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
