import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  QueryHistoryRequestSchema,
  QueryHistoryResponseSchema,
  QueryRequestSchema,
  QueryResponseSchema,
} from '../components'

export const v1Handler = new Hono()
  .post(
    '/v1/records:queryHistoryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience Report for a timeseries `history record` for a given site. Returns a `history record` that contains one or more `metric timeseries` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryHistoryRecord',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueryHistoryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['records'],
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
    validator('json', QueryHistoryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v1/records:queryRecord',
    describeRoute({
      description:
        'Queries the Chrome User Experience for a single `record` for a given site. Returns a `record` that contains one or more `metrics` corresponding to performance data about the requested site.',
      operationId: 'chromeuxreport.records.queryRecord',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueryResponseSchema) } },
          description: 'Successful response',
        },
      },
      tags: ['records'],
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
    validator('json', QueryRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
