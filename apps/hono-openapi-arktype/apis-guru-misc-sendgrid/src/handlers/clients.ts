import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type(
                  type({
                    'date?': type('string').describe('The date that the statistics were gathered.'),
                    'stats?': type(
                      type({
                        'metrics?': AdvancedStatsOpensSchema,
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
      summary: 'Retrieve email statistics by client type.',
      tags: ['Stats'],
    }),
    validator(
      'query',
      type({
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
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
                type(
                  type({
                    'date?': type('string').describe('The date that the statistics were gathered.'),
                    'stats?': type(
                      type({
                        'metrics?': AdvancedStatsOpensSchema,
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
      summary: 'Retrieve stats by a specific client type.',
      tags: ['Stats'],
    }),
    validator('param', type({ client_type: "'phone' | 'tablet' | 'webmail' | 'desktop'" })),
    validator(
      'query',
      type({
        start_date: 'string',
        'end_date?': 'string',
        'aggregated_by?': "'day' | 'week' | 'month'",
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
