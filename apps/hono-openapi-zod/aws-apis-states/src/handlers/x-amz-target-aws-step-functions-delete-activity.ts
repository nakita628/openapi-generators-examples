import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
    z.object({
      'x-amz-content-sha256': z.string().exactOptional(),
      'x-amz-date': z.string().exactOptional(),
      'x-amz-algorithm': z.string().exactOptional(),
      'x-amz-credential': z.string().exactOptional(),
      'x-amz-security-token': z.string().exactOptional(),
      'x-amz-signature': z.string().exactOptional(),
      'x-amz-signedheaders': z.string().exactOptional(),
      'x-amz-target': z.literal('AWSStepFunctions.DeleteActivity'),
    }),
  ),
  validator('json', DeleteActivityInputSchema),
  (c) => { throw new Error('Not implemented') },
)
