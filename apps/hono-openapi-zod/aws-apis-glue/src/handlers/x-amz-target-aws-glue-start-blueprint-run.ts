import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  ResourceNumberLimitExceededExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  StartBlueprintRunResponseSchema,
  StartBlueprintRunRequestSchema,
  IllegalBlueprintStateExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueStartBlueprintRunHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartBlueprintRun',
  describeRoute({
    operationId: 'StartBlueprintRun',
    description: 'Starts a new run of the specified blueprint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartBlueprintRunResponseSchema) } },
      },
      '480': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '481': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '482': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNumberLimitExceededException',
        content: {
          'application/json': { schema: resolver(ResourceNumberLimitExceededExceptionSchema) },
        },
      },
      '484': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '485': {
        description: 'IllegalBlueprintStateException',
        content: { 'application/json': { schema: resolver(IllegalBlueprintStateExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.StartBlueprintRun'),
    }),
  ),
  validator('json', StartBlueprintRunRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
