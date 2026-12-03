import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunDurationSchema,
  AssessmentRunFilterSchema,
  AssessmentRunStateSchema,
  AssessmentRunStateListSchema,
  DurationRangeSchema,
  FilterRulesPackageArnListSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListAssessmentRunsRequestSchema,
  ListAssessmentRunsResponseSchema,
  ListMaxResultsSchema,
  ListParentArnListSchema,
  ListReturnedArnListSchema,
  NamePatternSchema,
  NoSuchEntityExceptionSchema,
  PaginationTokenSchema,
  TimestampSchema,
  TimestampRangeSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListassessmentrunsModel } from './model'

export const xAmzTargetInspectorserviceListassessmentruns = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunDuration: AssessmentRunDurationSchema,
    AssessmentRunFilter: AssessmentRunFilterSchema,
    AssessmentRunState: AssessmentRunStateSchema,
    AssessmentRunStateList: AssessmentRunStateListSchema,
    DurationRange: DurationRangeSchema,
    FilterRulesPackageArnList: FilterRulesPackageArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAssessmentRunsRequest: ListAssessmentRunsRequestSchema,
    ListAssessmentRunsResponse: ListAssessmentRunsResponseSchema,
    ListMaxResults: ListMaxResultsSchema,
    ListParentArnList: ListParentArnListSchema,
    ListReturnedArnList: ListReturnedArnListSchema,
    NamePattern: NamePatternSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    PaginationToken: PaginationTokenSchema,
    Timestamp: TimestampSchema,
    TimestampRange: TimestampRangeSchema,
  })
  .post('/#X-Amz-Target=InspectorService.ListAssessmentRuns', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetInspectorserviceListassessmentrunsModel.ListAssessmentRunsQuery,
    headers: XAmzTargetInspectorserviceListassessmentrunsModel.ListAssessmentRunsHeaders,
    body: 'ListAssessmentRunsRequest',
    response: {
      200: 'ListAssessmentRunsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
      483: 'NoSuchEntityException',
    },
    detail: {
      tags: [],
      description:
        'Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates.',
      operationId: 'ListAssessmentRuns',
    },
  })
