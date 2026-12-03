import { Elysia } from 'elysia'
import {
  ArnSchema,
  BusinessReportFormatSchema,
  BusinessReportRecurrenceSchema,
  BusinessReportScheduleNameSchema,
  ConcurrentModificationExceptionSchema,
  CustomerS3BucketNameSchema,
  DateSchema,
  NotFoundExceptionSchema,
  S3KeyPrefixSchema,
  UpdateBusinessReportScheduleRequestSchema,
  UpdateBusinessReportScheduleResponseSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessUpdatebusinessreportscheduleModel } from './model'

export const xAmzTargetAlexaforbusinessUpdatebusinessreportschedule = new Elysia()
  .model({
    Arn: ArnSchema,
    BusinessReportFormat: BusinessReportFormatSchema,
    BusinessReportRecurrence: BusinessReportRecurrenceSchema,
    BusinessReportScheduleName: BusinessReportScheduleNameSchema,
    ConcurrentModificationException: ConcurrentModificationExceptionSchema,
    CustomerS3BucketName: CustomerS3BucketNameSchema,
    Date: DateSchema,
    NotFoundException: NotFoundExceptionSchema,
    S3KeyPrefix: S3KeyPrefixSchema,
    UpdateBusinessReportScheduleRequest: UpdateBusinessReportScheduleRequestSchema,
    UpdateBusinessReportScheduleResponse: UpdateBusinessReportScheduleResponseSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.UpdateBusinessReportSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessUpdatebusinessreportscheduleModel.UpdateBusinessReportScheduleHeaders,
    body: 'UpdateBusinessReportScheduleRequest',
    response: {
      200: 'UpdateBusinessReportScheduleResponse',
      480: 'NotFoundException',
      481: 'ConcurrentModificationException',
    },
    detail: {
      tags: [],
      description:
        'Updates the configuration of the report delivery schedule with the specified schedule ARN.',
      operationId: 'UpdateBusinessReportSchedule',
    },
  })
