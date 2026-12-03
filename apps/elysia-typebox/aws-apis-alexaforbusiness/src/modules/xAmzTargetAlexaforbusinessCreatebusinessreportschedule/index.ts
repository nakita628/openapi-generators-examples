import { Elysia } from 'elysia'
import {
  AlreadyExistsExceptionSchema,
  ArnSchema,
  BusinessReportContentRangeSchema,
  BusinessReportFormatSchema,
  BusinessReportIntervalSchema,
  BusinessReportRecurrenceSchema,
  BusinessReportScheduleNameSchema,
  ClientRequestTokenSchema,
  CreateBusinessReportScheduleRequestSchema,
  CreateBusinessReportScheduleResponseSchema,
  CustomerS3BucketNameSchema,
  DateSchema,
  S3KeyPrefixSchema,
  TagSchema,
  TagKeySchema,
  TagListSchema,
  TagValueSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessCreatebusinessreportscheduleModel } from './model'

export const xAmzTargetAlexaforbusinessCreatebusinessreportschedule = new Elysia()
  .model({
    AlreadyExistsException: AlreadyExistsExceptionSchema,
    Arn: ArnSchema,
    BusinessReportContentRange: BusinessReportContentRangeSchema,
    BusinessReportFormat: BusinessReportFormatSchema,
    BusinessReportInterval: BusinessReportIntervalSchema,
    BusinessReportRecurrence: BusinessReportRecurrenceSchema,
    BusinessReportScheduleName: BusinessReportScheduleNameSchema,
    ClientRequestToken: ClientRequestTokenSchema,
    CreateBusinessReportScheduleRequest: CreateBusinessReportScheduleRequestSchema,
    CreateBusinessReportScheduleResponse: CreateBusinessReportScheduleResponseSchema,
    CustomerS3BucketName: CustomerS3BucketNameSchema,
    Date: DateSchema,
    S3KeyPrefix: S3KeyPrefixSchema,
    Tag: TagSchema,
    TagKey: TagKeySchema,
    TagList: TagListSchema,
    TagValue: TagValueSchema,
  })
  .post('/#X-Amz-Target=AlexaForBusiness.CreateBusinessReportSchedule', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers:
      XAmzTargetAlexaforbusinessCreatebusinessreportscheduleModel.CreateBusinessReportScheduleHeaders,
    body: 'CreateBusinessReportScheduleRequest',
    response: { 200: 'CreateBusinessReportScheduleResponse', 480: 'AlreadyExistsException' },
    detail: {
      tags: [],
      description:
        'Creates a recurring schedule for usage reports to deliver to the specified S3 location with a specified daily or weekly interval.',
      operationId: 'CreateBusinessReportSchedule',
    },
  })
