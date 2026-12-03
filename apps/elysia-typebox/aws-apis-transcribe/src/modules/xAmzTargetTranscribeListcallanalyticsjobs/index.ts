import { Elysia } from 'elysia'
import {
  BadRequestExceptionSchema,
  CallAnalyticsJobNameSchema,
  CallAnalyticsJobStatusSchema,
  CallAnalyticsJobSummariesSchema,
  CallAnalyticsJobSummarySchema,
  DateTimeSchema,
  FailureReasonSchema,
  InternalFailureExceptionSchema,
  LanguageCodeSchema,
  LimitExceededExceptionSchema,
  ListCallAnalyticsJobsRequestSchema,
  ListCallAnalyticsJobsResponseSchema,
  MaxResultsSchema,
  NextTokenSchema,
} from '../../components/schemas'
import { XAmzTargetTranscribeListcallanalyticsjobsModel } from './model'

export const xAmzTargetTranscribeListcallanalyticsjobs = new Elysia()
  .model({
    BadRequestException: BadRequestExceptionSchema,
    CallAnalyticsJobName: CallAnalyticsJobNameSchema,
    CallAnalyticsJobStatus: CallAnalyticsJobStatusSchema,
    CallAnalyticsJobSummaries: CallAnalyticsJobSummariesSchema,
    CallAnalyticsJobSummary: CallAnalyticsJobSummarySchema,
    DateTime: DateTimeSchema,
    FailureReason: FailureReasonSchema,
    InternalFailureException: InternalFailureExceptionSchema,
    LanguageCode: LanguageCodeSchema,
    LimitExceededException: LimitExceededExceptionSchema,
    ListCallAnalyticsJobsRequest: ListCallAnalyticsJobsRequestSchema,
    ListCallAnalyticsJobsResponse: ListCallAnalyticsJobsResponseSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
  })
  .post('/#X-Amz-Target=Transcribe.ListCallAnalyticsJobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetTranscribeListcallanalyticsjobsModel.ListCallAnalyticsJobsQuery,
    headers: XAmzTargetTranscribeListcallanalyticsjobsModel.ListCallAnalyticsJobsHeaders,
    body: 'ListCallAnalyticsJobsRequest',
    response: {
      200: 'ListCallAnalyticsJobsResponse',
      480: 'BadRequestException',
      481: 'LimitExceededException',
      482: 'InternalFailureException',
    },
    detail: {
      tags: [],
      description:
        '<p>Provides a list of Call Analytics jobs that match the specified criteria. If no criteria are specified, all Call Analytics jobs are returned.</p> <p>To get detailed information about a specific Call Analytics job, use the operation.</p>',
      operationId: 'ListCallAnalyticsJobs',
    },
  })
