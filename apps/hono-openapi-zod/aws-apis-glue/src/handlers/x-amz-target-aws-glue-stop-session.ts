import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  InternalServiceExceptionSchema,
  OperationTimeoutExceptionSchema,
  AccessDeniedExceptionSchema,
  IllegalSessionStateExceptionSchema,
  ConcurrentModificationExceptionSchema,
  StopSessionResponseSchema,
  StopSessionRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueStopSessionHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopSession',
  describeRoute({
    operationId: 'StopSession',
    description: 'Stops the session.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopSessionResponseSchema) } },
      },
      '480': {
        description: 'AccessDeniedException',
        content: { 'application/json': { schema: resolver(AccessDeniedExceptionSchema) } },
      },
      '481': {
        description: 'InternalServiceException',
        content: { 'application/json': { schema: resolver(InternalServiceExceptionSchema) } },
      },
      '482': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
      '483': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '484': {
        description: 'IllegalSessionStateException',
        content: { 'application/json': { schema: resolver(IllegalSessionStateExceptionSchema) } },
      },
      '485': {
        description: 'ConcurrentModificationException',
        content: {
          'application/json': { schema: resolver(ConcurrentModificationExceptionSchema) },
        },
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
      'x-amz-target': z.literal('AWSGlue.StopSession'),
    }),
  ),
  validator('json', StopSessionRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
