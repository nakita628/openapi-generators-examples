import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  StopCrawlerScheduleResponseSchema,
  StopCrawlerScheduleRequestSchema,
  SchedulerNotRunningExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueStopCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StopCrawlerSchedule',
  describeRoute({
    operationId: 'StopCrawlerSchedule',
    description:
      'Sets the schedule state of the specified crawler to <code>NOT_SCHEDULED</code>, but does not stop the crawler if it is already running.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StopCrawlerScheduleResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'SchedulerNotRunningException',
        content: { 'application/json': { schema: resolver(SchedulerNotRunningExceptionSchema) } },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': { schema: resolver(SchedulerTransitioningExceptionSchema) },
        },
      },
      '483': {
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
      'x-amz-target': z.literal('AWSGlue.StopCrawlerSchedule'),
    }),
  ),
  validator('json', StopCrawlerScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
