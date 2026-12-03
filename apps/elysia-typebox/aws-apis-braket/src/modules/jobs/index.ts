import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  InternalServiceExceptionSchema,
  JobArnSchema,
  JobPrimaryStatusSchema,
  JobSummarySchema,
  JobSummaryListSchema,
  SearchJobsFilterSchema,
  SearchJobsFilterOperatorSchema,
  SearchJobsFilterValuesListSchema,
  SearchJobsResponseSchema,
  StringSchema,
  String256Schema,
  String64Schema,
  SyntheticTimestampDateTimeSchema,
  TagsMapSchema,
  ThrottlingExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { JobsModel } from './model'

export const jobs = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    InternalServiceException: InternalServiceExceptionSchema,
    JobArn: JobArnSchema,
    JobPrimaryStatus: JobPrimaryStatusSchema,
    JobSummary: JobSummarySchema,
    JobSummaryList: JobSummaryListSchema,
    SearchJobsFilter: SearchJobsFilterSchema,
    SearchJobsFilterOperator: SearchJobsFilterOperatorSchema,
    SearchJobsFilterValuesList: SearchJobsFilterValuesListSchema,
    SearchJobsResponse: SearchJobsResponseSchema,
    String: StringSchema,
    String256: String256Schema,
    String64: String64Schema,
    SyntheticTimestampDateTime: SyntheticTimestampDateTimeSchema,
    TagsMap: TagsMapSchema,
    ThrottlingException: ThrottlingExceptionSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .post('/jobs', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: JobsModel.SearchJobsQuery,
    headers: JobsModel.SearchJobsHeaders,
    body: JobsModel.SearchJobsBody,
    response: {
      200: 'SearchJobsResponse',
      480: 'AccessDeniedException',
      481: 'ThrottlingException',
      482: 'InternalServiceException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description: 'Searches for Amazon Braket jobs that match the specified filter values.',
      operationId: 'SearchJobs',
    },
  })
