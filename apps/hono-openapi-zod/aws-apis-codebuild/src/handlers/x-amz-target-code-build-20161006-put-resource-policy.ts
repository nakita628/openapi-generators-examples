import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNotFoundExceptionSchema,
  PutResourcePolicyOutputSchema,
  PutResourcePolicyInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006PutResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.PutResourcePolicy',
  describeRoute({
    operationId: 'PutResourcePolicy',
    description:
      ' Stores a resource policy for the ARN of a <code>Project</code> or <code>ReportGroup</code> object. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(PutResourcePolicyOutputSchema) } },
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
      'x-amz-target': z.literal('CodeBuild_20161006.PutResourcePolicy'),
    }),
  ),
  validator('json', PutResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
