import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  NoScheduleExceptionSchema,
  OperationTimeoutExceptionSchema,
  SchedulerRunningExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  StartCrawlerScheduleRequestSchema,
  StartCrawlerScheduleResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStartcrawlerscheduleModel } from './model'

export const xAmzTargetAwsglueStartcrawlerschedule = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    NoScheduleException: NoScheduleExceptionSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SchedulerRunningException: SchedulerRunningExceptionSchema,
    SchedulerTransitioningException: SchedulerTransitioningExceptionSchema,
    StartCrawlerScheduleRequest: StartCrawlerScheduleRequestSchema,
    StartCrawlerScheduleResponse: StartCrawlerScheduleResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StartCrawlerSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStartcrawlerscheduleModel.StartCrawlerScheduleHeaders,
    body: 'StartCrawlerScheduleRequest',
    response: {
      200: 'StartCrawlerScheduleResponse',
      480: 'EntityNotFoundException',
      481: 'SchedulerRunningException',
      482: 'SchedulerTransitioningException',
      483: 'NoScheduleException',
      484: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Changes the schedule state of the specified crawler to <code>SCHEDULED</code>, unless the crawler is already running or the schedule state is already <code>SCHEDULED</code>.',
      operationId: 'StartCrawlerSchedule',
    },
  })
