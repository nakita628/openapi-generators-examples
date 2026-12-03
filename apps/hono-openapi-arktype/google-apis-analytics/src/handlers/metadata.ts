import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
  validator('param', type({ reportType: 'string' })),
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
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
