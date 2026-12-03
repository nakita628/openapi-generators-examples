import { Elysia } from 'elysia'
import {
  ArnSchema,
  ConcurrentModificationExceptionSchema,
  DeleteBusinessReportScheduleRequestSchema,
  DeleteBusinessReportScheduleResponseSchema,
  NotFoundExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessDeletebusinessreportscheduleModel } from './model'

export const xAmzTargetAlexaforbusinessDeletebusinessreportschedule = new Elysia()
  .model({
    Arn: ArnSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    DeleteBusinessReportScheduleRequest: DeleteBusinessReportScheduleRequestSchema,
    DeleteBusinessReportScheduleResponse: DeleteBusinessReportScheduleResponseSchema,
    NotFoundException: NotFoundExceptionSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.DeleteBusinessReportSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessDeletebusinessreportscheduleModel.DeleteBusinessReportScheduleHeaders,
    body: 'DeleteBusinessReportScheduleRequest',
    response: {
      200: 'DeleteBusinessReportScheduleResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Deletes the recurring report delivery schedule with the specified schedule ARN.',
      operationId: 'DeleteBusinessReportSchedule',
    },
  })
