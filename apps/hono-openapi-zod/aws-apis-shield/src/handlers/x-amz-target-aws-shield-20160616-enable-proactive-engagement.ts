import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InternalErrorExceptionSchema,
  InvalidOperationExceptionSchema,
  InvalidParameterExceptionSchema,
  OptimisticLockExceptionSchema,
  ResourceNotFoundExceptionSchema,
  EnableProactiveEngagementResponseSchema,
  EnableProactiveEngagementRequestSchema,
} from '../components'

export const xAmzTargetAwsShield20160616EnableProactiveEngagementHandler = new Hono().post(
  '/#X-Amz-Target=AWSShield_20160616.EnableProactiveEngagement',
  describeRoute({
    operationId: 'EnableProactiveEngagement',
    description:
      'Authorizes the Shield Response Team (SRT) to use email and phone to notify contacts about escalations to the SRT and to initiate proactive customer support.',
    responses: {
      '200': {
        description: 'Success',
        content: {
          'application/json': { schema: resolver(EnableProactiveEngagementResponseSchema) },
        },
      },
      '480': {
        description: 'InternalErrorException',
        content: { 'application/json': { schema: resolver(InternalErrorExceptionSchema) } },
      },
      '481': {
        description: 'InvalidOperationException',
        content: { 'application/json': { schema: resolver(InvalidOperationExceptionSchema) } },
      },
      '482': {
        description: 'InvalidParameterException',
        content: { 'application/json': { schema: resolver(InvalidParameterExceptionSchema) } },
      },
      '483': {
        description: 'ResourceNotFoundException',
        content: { 'application/json': { schema: resolver(ResourceNotFoundExceptionSchema) } },
      },
      '484': {
        description: 'OptimisticLockException',
        content: { 'application/json': { schema: resolver(OptimisticLockExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSShield_20160616.EnableProactiveEngagement'),
    }),
  ),
  validator('json', EnableProactiveEngagementRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
