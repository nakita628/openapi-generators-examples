import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InternalServerErrorSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  ResourcePolicyConflictExceptionSchema,
  PutResourcePolicyResponseSchema,
  PutResourcePolicyRequestSchema,
  ResourcePolicyLimitExceededExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmPutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      'Creates or updates a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InternalServerError',
        content: { 'application/json': { schema: resolver(InternalServerErrorSchema) } },
      },
      '481': {
        description: 'ResourcePolicyInvalidParameterException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyInvalidParameterExceptionSchema) },
        },
      },
      '482': {
        description: 'ResourcePolicyLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyLimitExceededExceptionSchema) },
        },
      },
      '483': {
        description: 'ResourcePolicyConflictException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyConflictExceptionSchema) },
        },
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
      'x-amz-target': v.literal('AmazonSSM.PutResourcePolicy'),
    }),
  ),
  validator('json', PutResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
