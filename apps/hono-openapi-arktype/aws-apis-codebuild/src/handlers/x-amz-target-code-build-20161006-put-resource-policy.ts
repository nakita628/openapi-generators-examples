import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'CodeBuild_20161006.PutResourcePolicy'",
    }),
  ),
  validator('json', PutResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
