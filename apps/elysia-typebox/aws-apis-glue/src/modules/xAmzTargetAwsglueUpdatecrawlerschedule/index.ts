import { Elysia } from 'elysia'
import {
  CronExpressionSchema,
  EntityNotFoundExceptionSchema,
  InvalidInputExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  UpdateCrawlerScheduleRequestSchema,
  UpdateCrawlerScheduleResponseSchema,
  VersionMismatchExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueUpdatecrawlerscheduleModel } from './model'

export const xAmzTargetAwsglueUpdatecrawlerschedule = new Elysia()
  .model({
    CronExpression: CronExpressionSchema,
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SchedulerTransitioningException: SchedulerTransitioningExceptionSchema,
    UpdateCrawlerScheduleRequest: UpdateCrawlerScheduleRequestSchema,
    UpdateCrawlerScheduleResponse: UpdateCrawlerScheduleResponseSchema,
    VersionMismatchException: VersionMismatchExceptionSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.UpdateCrawlerSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueUpdatecrawlerscheduleModel.UpdateCrawlerScheduleHeaders,
    body: 'UpdateCrawlerScheduleRequest',
    response: {
      200: 'UpdateCrawlerScheduleResponse',
      480: 'EntityNotFoundException',
      481: 'InvalidInputException',
      482: 'VersionMismatchException',
      483: 'SchedulerTransitioningException',
      484: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description: 'Updates the schedule of a crawler using a <code>cron</code> expression. ',
      operationId: 'UpdateCrawlerSchedule',
    },
  })
