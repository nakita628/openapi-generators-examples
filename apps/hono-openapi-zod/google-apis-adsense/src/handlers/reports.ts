import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { AdsenseReportsGenerateResponseSchema, SavedReportsSchema } from '../components'

export const reportsHandler = new Hono()
  .get(
    '/reports',
    describeRoute({
      description:
        'Generate an AdSense report based on the report request sent in the query parameters. Returns the result as JSON; to retrieve output in CSV format specify "alt=csv" as a query parameter.',
      operationId: 'adsense.reports.generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AdsenseReportsGenerateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        startDate: z.string(),
        endDate: z.string(),
        accountId: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        currency: z.string().exactOptional(),
        dimension: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        filter: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50000),
          )
          .exactOptional(),
        metric: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
        useTimezoneReporting: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/saved',
    describeRoute({
      description: 'List all saved reports in this AdSense account.',
      operationId: 'adsense.reports.saved.list',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SavedReportsSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(100),
          )
          .exactOptional(),
        pageToken: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/reports/:savedReportId',
    describeRoute({
      description:
        'Generate an AdSense report based on the saved report ID sent in the query parameters.',
      operationId: 'adsense.reports.saved.generate',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(AdsenseReportsGenerateResponseSchema) },
          },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/adsense.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/adsense.readonly'],
        },
      ],
      tags: ['reports'],
    }),
    validator('param', z.object({ savedReportId: z.string() })),
    validator(
      'query',
      z.object({
        alt: z.enum(['csv', 'json']).exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        userIp: z.string().exactOptional(),
        locale: z.string().exactOptional(),
        maxResults: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(50000),
          )
          .exactOptional(),
        startIndex: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(0).max(5000),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
