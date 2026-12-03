import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  ConcurrentModificationExceptionSchema,
  IllegalBlueprintStateExceptionSchema,
  UpdateBlueprintResponseSchema,
  UpdateBlueprintRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueUpdateBlueprintHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateBlueprint',
  describeRoute({
    operationId: 'UpdateBlueprint',
    description: 'Updates a registered blueprint.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateBlueprintResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
      },
      '482': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '483': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '484': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.UpdateBlueprint'),
    }),
  ),
  validator('json', UpdateBlueprintRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
