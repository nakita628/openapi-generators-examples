import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ArnSchema,
  AssessmentRunDurationSchema,
  AssessmentTemplateFilterSchema,
  DurationRangeSchema,
  FilterRulesPackageArnListSchema,
  InternalExceptionSchema,
  InvalidInputExceptionSchema,
  ListAssessmentTemplatesRequestSchema,
  ListAssessmentTemplatesResponseSchema,
  ListMaxResultsSchema,
  ListParentArnListSchema,
  ListReturnedArnListSchema,
  NamePatternSchema,
  NoSuchEntityExceptionSchema,
  PaginationTokenSchema,
} from '../../components/schemas'
import { XAmzTargetInspectorserviceListassessmenttemplatesModel } from './model'

export const xAmzTargetInspectorserviceListassessmenttemplates = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    Arn: ArnSchema,
    AssessmentRunDuration: AssessmentRunDurationSchema,
    AssessmentTemplateFilter: AssessmentTemplateFilterSchema,
    DurationRange: DurationRangeSchema,
    FilterRulesPackageArnList: FilterRulesPackageArnListSchema,
    InternalException: InternalExceptionSchema,
    InvalidInputException: InvalidInputExceptionSchema,
    ListAssessmentTemplatesRequest: ListAssessmentTemplatesRequestSchema,
    ListAssessmentTemplatesResponse: ListAssessmentTemplatesResponseSchema,
    ListMaxResults: ListMaxResultsSchema,
    ListParentArnList: ListParentArnListSchema,
    ListReturnedArnList: ListReturnedArnListSchema,
    NamePattern: NamePatternSchema,
    NoSuchEntityException: NoSuchEntityExceptionSchema,
    PaginationToken: PaginationTokenSchema,
  })
  .post(
    '/#X-Amz-Target=InspectorService.ListAssessmentTemplates',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query: XAmzTargetInspectorserviceListassessmenttemplatesModel.ListAssessmentTemplatesQuery,
      headers:
        XAmzTargetInspectorserviceListassessmenttemplatesModel.ListAssessmentTemplatesHeaders,
      body: 'ListAssessmentTemplatesRequest',
      response: {
        200: 'ListAssessmentTemplatesResponse',
        480: 'InternalException',
        481: 'InvalidInputException',
        482: 'AccessDeniedException',
        483: 'NoSuchEntityException',
      },
      detail: {
        tags: [],
        description:
          'Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets.',
        operationId: 'ListAssessmentTemplates',
      },
    },
  )
