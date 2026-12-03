import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { ColumnsSchema } from '../components'

export const metadataHandler = new Hono().get(
  '/metadata/:reportType/columns',
  describeRoute({
    description: 'Lists all columns for a report type',
    operationId: 'analytics.metadata.columns.list',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(ColumnsSchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics.edit'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics.edit'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/analytics.readonly'],
        Oauth2c: ['https://www.googleapis.com/auth/analytics.readonly'],
      },
    ],
    tags: ['metadata'],
  }),
  validator('param', z.object({ reportType: z.string() })),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
