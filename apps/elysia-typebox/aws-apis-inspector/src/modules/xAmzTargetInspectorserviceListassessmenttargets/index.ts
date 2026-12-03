import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentTargetFilterSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListAssessmentTargetsRequestSchema,
  ListAssessmentTargetsResponseSchema,
  ListMaxResultsSchema,
  ListReturnedArnListSchema,
  NamePatternSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListassessmenttargetsModel } from './model'

export const xAmzTargetInspectorserviceListassessmenttargets = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentTargetFilter: AssessmentTargetFilterSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAssessmentTargetsRequest: ListAssessmentTargetsRequestSchema,
    ListAssessmentTargetsResponse: ListAssessmentTargetsResponseSchema,
    ListMaxResults: ListMaxResultsSchema,
    ListReturnedArnList: ListReturnedArnListSchema,
    NamePattern: NamePatternSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post('/#X-Amz-Target=InspectorService.ListAssessmentTargets', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetInspectorserviceListassessmenttargetsModel.ListAssessmentTargetsQuery,
    headers: XAmzTargetInspectorserviceListassessmenttargetsModel.ListAssessmentTargetsHeaders,
    body: 'ListAssessmentTargetsRequest',
    response: {
      200: 'ListAssessmentTargetsResponse',
      480: 'InternalException',
      481: 'InvalidInputException',
      482: 'AccessDeniedException',
    },
    detail: {
      tags: [],
      description:
        'Lists the ARNs of the assessment targets within this AWS account. For more information about assessment targets, see <a href="https://docs.aws.amazon.com/inspector/latest/userguide/inspector_applications.html">Amazon Inspector Assessment Targets</a>.',
      operationId: 'ListAssessmentTargets',
    },
  })
