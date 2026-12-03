import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { UsageDailySnapshotEntitySchema } from '../components'

export const usageDailySnapshotsHandler = new Hono().get(
  '/usage_daily_snapshots',
  describeRoute({
    description: 'List Usage Daily Snapshots',
    operationId: 'GetUsageDailySnapshots',
    responses: {
      '200': {
        content: {
          'application/json': { schema: resolver(type(UsageDailySnapshotEntitySchema).array()) },
        },
        description: 'A list of UsageDailySnapshots objects.',
        'x-ms-summary': 'A list of UsageDailySnapshots objects.',
      },
      '400': { description: 'Bad Request', 'x-ms-summary': 'Bad Request' },
      '401': { description: 'Unauthorized', 'x-ms-summary': 'Unauthorized' },
      '403': { description: 'Forbidden', 'x-ms-summary': 'Forbidden' },
      '404': { description: 'Not Found', 'x-ms-summary': 'Not Found' },
      '405': { description: 'Method Not Allowed', 'x-ms-summary': 'Method Not Allowed' },
      '409': { description: 'Conflict', 'x-ms-summary': 'Conflict' },
      '412': { description: 'Precondition Failed', 'x-ms-summary': 'Precondition Failed' },
      '422': { description: 'Unprocessable Entity', 'x-ms-summary': 'Unprocessable Entity' },
      '423': { description: 'Locked', 'x-ms-summary': 'Locked' },
      '429': { description: 'Too Many Requests', 'x-ms-summary': 'Too Many Requests' },
    },
    summary: 'List Usage Daily Snapshots',
    tags: ['usage_daily_snapshots'],
  }),
  validator(
    'query',
    type({
      'cursor?': 'string',
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
