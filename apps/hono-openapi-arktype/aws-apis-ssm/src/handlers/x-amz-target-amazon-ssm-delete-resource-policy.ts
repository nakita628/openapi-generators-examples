import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InternalServerErrorSchema,
  DeleteResourcePolicyResponseSchema,
  DeleteResourcePolicyRequestSchema,
  ResourcePolicyInvalidParameterExceptionSchema,
  ResourcePolicyConflictExceptionSchema,
} from '../components'

export const xAmzTargetAmazonSsmDeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=AmazonSSM.DeleteResourcePolicy',
  describeRoute({
    operationId: 'DeleteResourcePolicy',
    description:
      'Deletes a Systems Manager resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your Systems Manager resources. Currently, <code>OpsItemGroup</code> is the only resource that supports Systems Manager resource policies. The resource policy for <code>OpsItemGroup</code> enables Amazon Web Services accounts to view and interact with OpsCenter operational work items (OpsItems).',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteResourcePolicyResponseSchema) } },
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
        description: 'ResourcePolicyConflictException',
        content: {
          'application/json': { schema: resolver(ResourcePolicyConflictExceptionSchema) },
        },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AmazonSSM.DeleteResourcePolicy'",
    }),
  ),
  validator('json', DeleteResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
