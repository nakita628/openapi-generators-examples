import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { AdvancedStatsOpensSchema } from '../components'

export const devicesHandler = new Hono().get(
  '/devices/stats',
  describeRoute({
    description:
      '**This endpoint allows you to retrieve your email statistics segmented by the device type.**\n\n**We only store up to 7 days of email activity in our database.** By default, 500 items will be returned per request via the Advanced Stats API endpoints.\n\n## Available Device Types\n| **Device** | **Description** | **Example** |\n|---|---|---|\n| Desktop | Email software on desktop computer. | I.E., Outlook, Sparrow, or Apple Mail. |\n| Webmail |\tA web-based email client. | I.E., Yahoo, Google, AOL, or Outlook.com. |\n| Phone | A smart phone. | iPhone, Android, Blackberry, etc.\n| Tablet | A tablet computer. | iPad, android based tablet, etc. |\n| Other | An unrecognized device. |\n\nAdvanced Stats provide a more in-depth view of your email statistics and the actions taken by your recipients. You can segment these statistics by geographic location, device type, client type, browser, and mailbox provider. For more information about statistics, please see our [Statistics Overview](https://sendgrid.com/docs/ui/analytics-and-reporting/stats-overview/).',
    operationId: 'GET_devices-stats',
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
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-12',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-13',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-14',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-15',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-16',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-17',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-18',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-19',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-20',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-21',
                    stats: [
                      { metrics: { opens: 1, unique_opens: 1 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-22',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-23',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-24',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-25',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-26',
                    stats: [
                      { metrics: { opens: 2, unique_opens: 2 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-27',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-28',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-29',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-30',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-10-31',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-01',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-02',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-03',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-04',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-05',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-06',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-07',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-08',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-09',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
                    ],
                  },
                  {
                    date: '2015-11-10',
                    stats: [
                      { metrics: { opens: 0, unique_opens: 0 }, name: 'Webmail', type: 'device' },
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
    summary: 'Retrieve email statistics by device type.',
    tags: ['Stats'],
  }),
  validator(
    'query',
    type({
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
