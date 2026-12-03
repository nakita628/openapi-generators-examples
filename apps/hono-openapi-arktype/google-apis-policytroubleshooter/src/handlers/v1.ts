import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema,
  GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema,
} from '../components'

export const v1Handler = new Hono().post(
  '/v1/iam:troubleshoot',
  describeRoute({
    description:
      'Checks whether a principal has a specific permission for a specific resource, and explains why the principal does or does not have that permission.',
    operationId: 'policytroubleshooter.iam.troubleshoot',
    responses: {
      '200': {
        content: {
          'application/json': {
            schema: resolver(GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyResponseSchema),
          },
        },
        description: 'Successful response',
      },
    },
    security: [
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform'],
      },
    ],
    tags: ['iam'],
  }),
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
  validator('json', GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
