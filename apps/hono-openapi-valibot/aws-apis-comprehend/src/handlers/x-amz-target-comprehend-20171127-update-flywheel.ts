import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  InvalidRequestExceptionSchema,
  InternalServerExceptionSchema,
  TooManyRequestsExceptionSchema,
  ResourceNotFoundExceptionSchema,
  KmsKeyValidationExceptionSchema,
  UpdateFlywheelResponseSchema,
  UpdateFlywheelRequestSchema,
} from '../components'

export const xAmzTargetComprehend20171127UpdateFlywheelHandler = new Hono().post(
  '/#X-Amz-Target=Comprehend_20171127.UpdateFlywheel',
  describeRoute({
    operationId: 'UpdateFlywheel',
    description: 'Update the configuration information for an existing flywheel.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateFlywheelResponseSchema) } },
      },
      '480': {
        description: 'InvalidRequestException',
        content: { 'application/json': { schema: resolver(InvalidRequestExceptionSchema) } },
      },
      '481': {
        description: 'TooManyRequestsException',
        content: { 'application/json': { schema: resolver(TooManyRequestsExceptionSchema) } },
      },
      '482': {
        description: 'KmsKeyValidationException',
        content: { 'application/json': { schema: resolver(KmsKeyValidationExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'InternalServerException',
        content: { 'application/json': { schema: resolver(InternalServerExceptionSchema) } },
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
      'x-amz-target': v.literal('Comprehend_20171127.UpdateFlywheel'),
    }),
  ),
  validator('json', UpdateFlywheelRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
