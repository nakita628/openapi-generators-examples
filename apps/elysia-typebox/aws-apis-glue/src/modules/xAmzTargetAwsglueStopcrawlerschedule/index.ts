import { Elysia } from 'elysia'
import {
  EntityNotFoundExceptionSchema,
  NameStringSchema,
  OperationTimeoutExceptionSchema,
  SchedulerNotRunningExceptionSchema,
  SchedulerTransitioningExceptionSchema,
  StopCrawlerScheduleRequestSchema,
  StopCrawlerScheduleResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAwsglueStopcrawlerscheduleModel } from './model'

export const xAmzTargetAwsglueStopcrawlerschedule = new Elysia()
  .model({
    EntityNotFoundException: EntityNotFoundExceptionSchema,
    NameString: NameStringSchema,
    OperationTimeoutException: OperationTimeoutExceptionSchema,
    SchedulerNotRunningException: SchedulerNotRunningExceptionSchema,
    SchedulerTransitioningException: SchedulerTransitioningExceptionSchema,
    StopCrawlerScheduleRequest: StopCrawlerScheduleRequestSchema,
    StopCrawlerScheduleResponse: StopCrawlerScheduleResponseSchema,
  })
  .post('/#X-Amz-Target=AWSGlue.StopCrawlerSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: XAmzTargetAwsglueStopcrawlerscheduleModel.StopCrawlerScheduleHeaders,
    body: 'StopCrawlerScheduleRequest',
    response: {
      200: 'StopCrawlerScheduleResponse',
      480: 'EntityNotFoundException',
      481: 'SchedulerNotRunningException',
      482: 'SchedulerTransitioningException',
      483: 'OperationTimeoutException',
    },
    detail: {
      tags: [],
      description:
        'Sets the schedule state of the specified crawler to <code>NOT_SCHEDULED</code>, but does not stop the crawler if it is already running.',
      operationId: 'StopCrawlerSchedule',
    },
  })
