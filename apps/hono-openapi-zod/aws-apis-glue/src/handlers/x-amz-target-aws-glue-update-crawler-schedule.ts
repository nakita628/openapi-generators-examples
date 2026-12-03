import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  InvalidInputExceptionSchema,
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  VersionMismatchExceptionSchema,
  UpdateCrawlerScheduleResponseSchema,
  UpdateCrawlerScheduleRequestSchema,
} from '../components'

export const xAmzTargetAwsGlueUpdateCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule',
  describeRoute({
    operationId: 'UpdateCrawlerSchedule',
    description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(UpdateCrawlerScheduleResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'InvalidInputException',
        content: { 'application/json': { schema: resolver(InvalidInputExceptionSchema) } },
      },
      '482': {
        description: 'VersionMismatchException',
        content: { 'application/json': { schema: resolver(VersionMismatchExceptionSchema) } },
      },
      '483': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': { schema: resolver(SchedulerTransitioningExceptionSchema) },
        },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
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
      'x-amz-target': z.literal('AWSGlue.UpdateCrawlerSchedule'),
    }),
  ),
  validator('json', UpdateCrawlerScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
