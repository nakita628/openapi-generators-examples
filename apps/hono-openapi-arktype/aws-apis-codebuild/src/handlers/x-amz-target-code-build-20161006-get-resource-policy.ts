import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.GetResourcePolicy'",
    }),
  ),
  validator('json', GetResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
