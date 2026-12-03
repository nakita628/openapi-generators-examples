import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('CodeBuild_20161006.GetResourcePolicy'),
    }),
  ),
  validator('json', GetResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
