import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ValidationExceptionSchema,
  ResourceNotFoundExceptionSchema,
  TagResourceRequestSchema,
} from '../components'

export const xAmzTargetOpsWorks20130218TagResourceHandler = new Hono().post(
  '/#X-Amz-Target=OpsWorks_20130218.TagResource',
  describeRoute({
    operationId: 'TagResource',
    description:
      'Apply cost-allocation tags to a specified stack or layer in AWS OpsWorks Stacks. For more information about how tagging works, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/tagging.html">Tags</a> in the AWS OpsWorks User Guide.',
    responses: {
      '200': { description: 'Success' },
      '480': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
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
      'x-amz-target': v.literal('OpsWorks_20130218.TagResource'),
    }),
  ),
  validator('json', TagResourceRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
