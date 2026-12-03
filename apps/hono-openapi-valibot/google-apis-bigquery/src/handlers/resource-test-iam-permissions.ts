import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { TestIamPermissionsRequestSchema, TestIamPermissionsResponseSchema } from '../components'

export const resourceTestIamPermissionsHandler = new Hono().post(
  '/:resource:testIamPermissions',
  describeRoute({
    description:
      'Returns permissions that a caller has on the specified resource. If the resource does not exist, this will return an empty set of permissions, not a `NOT_FOUND` error. Note: This operation is designed to be used for building permission-aware UIs and command-line tools, not for authorization checking. This operation may "fail open" without warning.',
    operationId: 'bigquery.tables.testIamPermissions',
    responses: {
      '200': {
        content: { 'application/json': { schema: resolver(TestIamPermissionsResponseSchema) } },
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
      {
        Oauth2: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
        Oauth2c: ['https://www.googleapis.com/auth/cloud-platform.read-only'],
      },
    ],
    tags: ['tables'],
  }),
  validator('param', v.object({ resource: v.string() })),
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
  validator('json', TestIamPermissionsRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
