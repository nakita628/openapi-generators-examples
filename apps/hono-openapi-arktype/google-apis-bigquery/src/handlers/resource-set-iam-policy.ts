import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import { PolicySchema, SetIamPolicyRequestSchema } from '../components'

export const resourceSetIamPolicyHandler = new Hono().post(
  '/:resource:setIamPolicy',
  describeRoute({
    description:
      'Sets the access control policy on the specified resource. Replaces any existing policy. Can return `NOT_FOUND`, `INVALID_ARGUMENT`, and `PERMISSION_DENIED` errors.',
    operationId: 'bigquery.tables.setIamPolicy',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(PolicySchema) } },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/bigquery'],
        Oauth2c: ['https://www.googleapis.com/auth/bigquery'],
      },
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['tables'],
  }),
  validator('param', type({ resource: 'string' })),
  validator(
    'query',
    type({
      '$.xgafv?': "'1' | '2'",
      'access_token?': 'string',
      'alt?': "'json' | 'media' | 'proto'",
      'callback?': 'string',
      'fields?': 'string',
      'key?': 'string',
      'oauth_token?': 'string',
      'prettyPrint?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'quotaUser?': 'string',
      'upload_protocol?': 'string',
      'uploadType?': 'string',
    }),
  ),
  validator('json', SetIamPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
