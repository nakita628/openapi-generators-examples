import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
  validator('param', v.object({ reportType: v.string() })),
  validator(
    'query',
    v.partial(
      v.object({
        alt: v.literal('json'),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        userIp: v.string(),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
