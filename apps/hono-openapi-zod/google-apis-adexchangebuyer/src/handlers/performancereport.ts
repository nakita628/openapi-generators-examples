import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      alt: z.literal('json').exactOptional(),
      fields: z.string().exactOptional(),
      key: z.string().exactOptional(),
      oauth_token: z.string().exactOptional(),
      prettyPrint: z.stringbool().exactOptional(),
      quotaUser: z.string().exactOptional(),
      userIp: z.string().exactOptional(),
      accountId: z.string(),
      endDateTime: z.string(),
      startDateTime: z.string(),
      maxResults: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(1000),
        )
        .exactOptional(),
      pageToken: z.string().exactOptional(),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
