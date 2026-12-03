import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  EntityNotFoundExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  StartCrawlerScheduleResponseSchema,
  StartCrawlerScheduleRequestSchema,
  SchedulerRunningExceptionSchema,
  NoScheduleExceptionSchema,
} from '../components'

export const xAmzTargetAwsGlueStartCrawlerScheduleHandler = new Hono().post(
  '/#X-Amz-Target=AWSGlue.StartCrawlerSchedule',
  describeRoute({
    operationId: 'StartCrawlerSchedule',
    description:
      'Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.',
    responses: {
      '200': {
        description: 'Success',
        content: { 'application/json': { schema: resolver(StartCrawlerScheduleResponseSchema) } },
      },
      '480': {
        description: 'EntityNotFoundException',
        content: { 'application/json': { schema: resolver(EntityNotFoundExceptionSchema) } },
      },
      '481': {
        description: 'SchedulerRunningException',
        content: { 'application/json': { schema: resolver(SchedulerRunningExceptionSchema) } },
      },
      '482': {
        description: 'SchedulerTransitioningException',
        content: {
          'application/json': { schema: resolver(SchedulerTransitioningExceptionSchema) },
        },
      },
      '483': {
        description: 'NoScheduleException',
        content: { 'application/json': { schema: resolver(NoScheduleExceptionSchema) } },
      },
      '484': {
        description: 'OperationTimeoutException',
        content: { 'application/json': { schema: resolver(OperationTimeoutExceptionSchema) } },
      },
    },
  }),
  validator(
    'header',
    type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
      'x-amz-target': "'AWSGlue.StartCrawlerSchedule'",
    }),
  ),
  validator('json', StartCrawlerScheduleRequestSchema),
  (c) => { throw new Error('Not implemented') },
)
