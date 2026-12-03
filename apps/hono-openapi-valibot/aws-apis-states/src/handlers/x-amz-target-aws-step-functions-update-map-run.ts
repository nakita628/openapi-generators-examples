import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
    v.object({
      'x-amz-content-sha256': v.optional(v.string()),
      'x-amz-date': v.optional(v.string()),
      'x-amz-algorithm': v.optional(v.string()),
      'x-amz-credential': v.optional(v.string()),
      'x-amz-security-token': v.optional(v.string()),
      'x-amz-signature': v.optional(v.string()),
      'x-amz-signedheaders': v.optional(v.string()),
      'x-amz-target': v.literal('AWSStepFunctions.UpdateMapRun'),
    }),
  ),
  validator('json', UpdateMapRunInputSchema),
  (c) => { throw new Error('Not implemented') },
)
