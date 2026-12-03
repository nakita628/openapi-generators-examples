import { Elysia } from 'elysia'
import {
  ArnSchema,
  BusinessReportSchema,
  BusinessReportContentRangeSchema,
  BusinessReportDeliveryTimeSchema,
  BusinessReportDownloadUrlSchema,
  BusinessReportFailureCodeSchema,
  BusinessReportFormatSchema,
  BusinessReportIntervalSchema,
  BusinessReportRecurrenceSchema,
  BusinessReportS3LocationSchema,
  BusinessReportS3PathSchema,
  BusinessReportScheduleSchema,
  BusinessReportScheduleListSchema,
  BusinessReportScheduleNameSchema,
  BusinessReportStatusSchema,
  CustomerS3BucketNameSchema,
  DateSchema,
  ListBusinessReportSchedulesRequestSchema,
  ListBusinessReportSchedulesResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
  S3KeyPrefixSchema,
} from '../../components/schemas'
import { XAmzTargetAlexaforbusinessListbusinessreportschedulesModel } from './model'

export const xAmzTargetAlexaforbusinessListbusinessreportschedules = new Elysia()
  .model({
    Arn: ArnSchema,
    BusinessReport: BusinessReportSchema,
    BusinessReportContentRange: BusinessReportContentRangeSchema,
    BusinessReportDeliveryTime: BusinessReportDeliveryTimeSchema,
    BusinessReportDownloadUrl: BusinessReportDownloadUrlSchema,
    BusinessReportFailureCode: BusinessReportFailureCodeSchema,
    BusinessReportFormat: BusinessReportFormatSchema,
    BusinessReportInterval: BusinessReportIntervalSchema,
    BusinessReportRecurrence: BusinessReportRecurrenceSchema,
    BusinessReportS3Location: BusinessReportS3LocationSchema,
    BusinessReportS3Path: BusinessReportS3PathSchema,
    BusinessReportSchedule: BusinessReportScheduleSchema,
    BusinessReportScheduleList: BusinessReportScheduleListSchema,
    BusinessReportScheduleName: BusinessReportScheduleNameSchema,
    BusinessReportStatus: BusinessReportStatusSchema,
    CustomerS3BucketName: CustomerS3BucketNameSchema,
    Date: DateSchema,
    ListBusinessReportSchedulesRequest: ListBusinessReportSchedulesRequestSchema,
    ListBusinessReportSchedulesResponse: ListBusinessReportSchedulesResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    S3KeyPrefix: S3KeyPrefixSchema,
  })
  .post(
    '/#X-Amz-Target=AlexaForBusiness.ListBusinessReportSchedules',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetAlexaforbusinessListbusinessreportschedulesModel.ListBusinessReportSchedulesQuery,
      headers:
        XAmzTargetAlexaforbusinessListbusinessreportschedulesModel.ListBusinessReportSchedulesHeaders,
      body: 'ListBusinessReportSchedulesRequest',
      response: { 200: 'ListBusinessReportSchedulesResponse' },
      detail: {
        tags: [],
        description:
          'Lists the details of the schedules that a user configured. A download URL of the report associated with each schedule is returned every time this action is called. A new download URL is returned each time, and is valid for 24 hours.',
        operationId: 'ListBusinessReportSchedules',
      },
    },
  )
