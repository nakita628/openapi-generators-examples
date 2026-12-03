import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
  validator('json', GoogleCloudPolicytroubleshooterV1TroubleshootIamPolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
