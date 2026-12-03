import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  GetResourcePolicyOutputSchema,
  GetResourcePolicyInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006GetResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.GetResourcePolicy',
  describeRoute({
    operationId: 'GetResourcePolicy',
    description: ' Gets a resource policy that is identified by its resource ARN. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(GetResourcePolicyOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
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
      'x-amz-target': v.literal('CodeBuild_20161006.GetResourcePolicy'),
    }),
  ),
  validator('json', GetResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
