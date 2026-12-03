import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AmazonSSM.PutResourcePolicy'),
    }),
  ),
  validator('json', PutResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
