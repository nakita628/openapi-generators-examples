import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  ResourceNotFoundExceptionSchema,
  PutResourcePolicyResponseSchema,
  PutResourcePolicyRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      'Attaches a resource-based policy to a custom model. You can use this policy to authorize an entity in another Amazon Web Services account to import the custom model, which replicates it in Amazon Comprehend in their account.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '482': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('Comprehend_20171127.PutResourcePolicy'),
    }),
  ),
  validator('json', PutResourcePolicyRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
