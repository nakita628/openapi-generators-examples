import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  InvalidArnSchema,
  DeleteActivityOutputSchema,
  DeleteActivityInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsDeleteActivityHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.DeleteActivity',
  describeRoute({
    operationId: 'DeleteActivity',
    description: 'Deletes an activity.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(DeleteActivityOutputSchema) } },
      },
      '480': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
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
      'x-amz-target': "'AWSStepFunctions.DeleteActivity'",
    }),
  ),
  validator('json', DeleteActivityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
