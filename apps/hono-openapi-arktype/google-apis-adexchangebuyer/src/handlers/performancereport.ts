import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PerformanceReportListSchema } from '../components'

export const performancereportHandler = new Hono().get(
  '/performancereport',
  describeRoute({
    description: "Retrieves the authenticated user's list of performance metrics.",
    operationId: 'adexchangebuyer.performanceReport.list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PerformanceReportListSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/adexchange.buyer'],
        Oauth2c: ['https://www.googleapis.com/auth/adexchange.buyer'],
      },
    ],
    tags: ['performanceReport'],
  }),
  validator(
    'query',
    type({
      'alt?': "'json'",
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'userIp?': 'string',
      accountId: 'string',
      endDateTime: 'string',
      startDateTime: 'string',
      'maxResults?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 1000'),
      'pageToken?': 'string',
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
