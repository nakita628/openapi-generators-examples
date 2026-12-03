import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidArnSchema,
  ValidationExceptionSchema,
  ResourceNotFoundSchema,
  UpdateMapRunOutputSchema,
  UpdateMapRunInputSchema,
} from '../components'

export const xAmzTargetAwsStepFunctionsUpdateMapRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSStepFunctions.UpdateMapRun',
  describeRoute({
    operationId: 'UpdateMapRun',
    description:
      "Updates an in-progress Map Run's configuration to include changes to the settings that control maximum concurrency and Map Run failure.",
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateMapRunOutputSchema) } },
      },
      '480': {
        description: 'ResourceNotFound',
        content: { 'application/json': { schema: resolver(ResourceNotFoundSchema) } },
      },
      '481': {
        description: 'InvalidArn',
        content: { 'application/json': { schema: resolver(InvalidArnSchema) } },
      },
      '482': {
        description: 'ValidationException',
        content: { 'application/json': { schema: resolver(ValidationExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSStepFunctions.UpdateMapRun'),
    }),
  ),
  validator('json', UpdateMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
