import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  GetReportsRequestSchema,
  GetReportsResponseSchema,
  SearchUserActivityRequestSchema,
  SearchUserActivityResponseSchema,
} from '../components'

export const v4Handler = new Hono()
  .post(
    '/v4/reports:batchGet',
    describeRoute({
      description: 'Returns the Analytics data.',
      operationId: 'analyticsreporting.reports.batchGet',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetReportsResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['reports'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', GetReportsRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/userActivity:search',
    describeRoute({
      description: 'Returns User Activity data.',
      operationId: 'analyticsreporting.userActivity.search',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(SearchUserActivityResponseSchema) } },
          description: 'Successful response',
        },
      },
      security: [
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics'],
        },
        {
          Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
          Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
        },
      ],
      tags: ['userActivity'],
    }),
    validator(
      'query',
      z.object({
        '$.xgafv': z.enum(['1', '2']).exactOptional(),
        access_token: z.string().exactOptional(),
        alt: z.enum(['json', 'media', 'proto']).exactOptional(),
        callback: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        key: z.string().exactOptional(),
        oauth_token: z.string().exactOptional(),
        prettyPrint: z.stringbool().exactOptional(),
        quotaUser: z.string().exactOptional(),
        upload_protocol: z.string().exactOptional(),
        uploadType: z.string().exactOptional(),
      }),
    ),
    validator('json', SearchUserActivityRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
