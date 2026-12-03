import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import { ValidationExceptionSchema, UpdateMyUserProfileRequestSchema } from '../components'

export const xAmzTargetOpsWorks20130218UpdateMyUserProfileHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
  describeRoute({
    operationId: 'UpdateMyUserProfile',
    description:
      '<p>Updates a user\'s SSH public key.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('OpsWorks_20130218.UpdateMyUserProfile'),
    }),
  ),
  validator('json', UpdateMyUserProfileRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
