import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidInputExceptionSchema,
  DeleteResourcePolicyOutputSchema,
  DeleteResourcePolicyInputSchema,
} from '../components'

export const xAmzTargetCodeBuild20161006DeleteResourcePolicyHandler = new Hono().post(
  '/#X-Amz-Target=CodeBuild_20161006.DeleteResourcePolicy',
  describeRoute({
    operationId: 'DeleteResourcePolicy',
    description: ' Deletes a resource policy that is identified by its resource ARN. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteResourcePolicyOutputSchema) } },
      },
      '480': {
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
      'x-amz-target': "'CodeBuild_20161006.DeleteResourcePolicy'",
    }),
  ),
  validator('json', DeleteResourcePolicyInputSchema),
  (c) => { throw new Error('Not implemented') },
)
