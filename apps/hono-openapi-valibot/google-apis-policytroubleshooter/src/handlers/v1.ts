import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        '$.xgafv': v.picklist(['1', '2']),
        access_token: v.string(),
        alt: v.picklist(['json', 'media', 'proto']),
        callback: v.string(),
        fields: v.string(),
        key: v.string(),
        oauth_token: v.string(),
        prettyPrint: v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
        quotaUser: v.string(),
        upload_protocol: v.string(),
        uploadType: v.string(),
      }),
    ),
  ),
  validator('json', GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
