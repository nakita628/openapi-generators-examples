import { Elysia } from 'elysia'
import {
  AccessDeniedExceptionSchema,
  ControlDomainInsightsSchema,
  ControlDomainInsightsListSchema,
  ControlInsightsMetadataSchema,
  ControlInsightsMetadataByAssessmentSchema,
  ControlInsightsMetadataByAssessmentItemSchema,
  ControlInsightsMetadataItemSchema,
  EvidenceInsightsSchema,
  GetInsightsByAssessmentResponseSchema,
  GetInsightsResponseSchema,
  InsightsSchema,
  InsightsByAssessmentSchema,
  InternalServerExceptionSchema,
  ListAssessmentControlInsightsByControlDomainResponseSchema,
  ListControlDomainInsightsByAssessmentResponseSchema,
  ListControlDomainInsightsResponseSchema,
  ListControlInsightsByControlDomainResponseSchema,
  NonEmptyStringSchema,
  NullableIntegerSchema,
  ResourceNotFoundExceptionSchema,
  TimestampSchema,
  TokenSchema,
  UUIDSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { InsightsModel } from './model'

export const insights = new Elysia()
  .model({
    AccessDeniedException: AccessDeniedExceptionSchema,
    ControlDomainInsights: ControlDomainInsightsSchema,
    ControlDomainInsightsList: ControlDomainInsightsListSchema,
    ControlInsightsMetadata: ControlInsightsMetadataSchema,
    ControlInsightsMetadataByAssessment: ControlInsightsMetadataByAssessmentSchema,
    ControlInsightsMetadataByAssessmentItem: ControlInsightsMetadataByAssessmentItemSchema,
    ControlInsightsMetadataItem: ControlInsightsMetadataItemSchema,
    EvidenceInsights: EvidenceInsightsSchema,
    GetInsightsByAssessmentResponse: GetInsightsByAssessmentResponseSchema,
    GetInsightsResponse: GetInsightsResponseSchema,
    Insights: InsightsSchema,
    InsightsByAssessment: InsightsByAssessmentSchema,
    InternalServerException: InternalServerExceptionSchema,
    ListAssessmentControlInsightsByControlDomainResponse:
      ListAssessmentControlInsightsByControlDomainResponseSchema,
    ListControlDomainInsightsByAssessmentResponse:
      ListControlDomainInsightsByAssessmentResponseSchema,
    ListControlDomainInsightsResponse: ListControlDomainInsightsResponseSchema,
    ListControlInsightsByControlDomainResponse: ListControlInsightsByControlDomainResponseSchema,
    NonEmptyString: NonEmptyStringSchema,
    NullableInteger: NullableIntegerSchema,
    ResourceNotFoundException: ResourceNotFoundExceptionSchema,
    Timestamp: TimestampSchema,
    Token: TokenSchema,
    UUID: UUIDSchema,
    ValidationException: ValidationExceptionSchema,
  })
  .get('/insights', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: InsightsModel.GetInsightsHeaders,
    response: {
      200: 'GetInsightsResponse',
      480: 'AccessDeniedException',
      481: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets the latest analytics data for all your current active assessments. ',
      operationId: 'GetInsights',
    },
  })
  .get('/insights/assessments/:assessmentId', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: InsightsModel.GetInsightsByAssessmentParams,
    headers: InsightsModel.GetInsightsByAssessmentHeaders,
    response: {
      200: 'GetInsightsByAssessmentResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description: 'Gets the latest analytics data for a specific active assessment. ',
      operationId: 'GetInsightsByAssessment',
    },
  })
  .get(
    '/insights/controls-by-assessment#controlDomainId&assessmentId',
    ({ query, headers }) => { throw new Error('Not implemented') },
    {
      query: InsightsModel.ListAssessmentControlInsightsByControlDomainQuery,
      headers: InsightsModel.ListAssessmentControlInsightsByControlDomainHeaders,
      response: {
        200: 'ListAssessmentControlInsightsByControlDomainResponse',
        480: 'ValidationException',
        481: 'ResourceNotFoundException',
        482: 'AccessDeniedException',
        483: 'InternalServerException',
      },
      detail: {
        tags: [],
        description:
          '<p>Lists the latest analytics data for controls within a specific control domain and a specific active assessment.</p> <note> <p>Control insights are listed only if the control belongs to the control domain and assessment that was specified. Moreover, the control must have collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsByAssessment</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
        operationId: 'ListAssessmentControlInsightsByControlDomain',
      },
    },
  )
  .get('/insights/control-domains', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InsightsModel.ListControlDomainInsightsQuery,
    headers: InsightsModel.ListControlDomainInsightsHeaders,
    response: {
      200: 'ListControlDomainInsightsResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the latest analytics data for control domains across all of your active assessments. </p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that control domain.</p> </note>',
      operationId: 'ListControlDomainInsights',
    },
  })
  .get('/insights/control-domains-by-assessment#assessmentId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InsightsModel.ListControlDomainInsightsByAssessmentQuery,
    headers: InsightsModel.ListControlDomainInsightsByAssessmentHeaders,
    response: {
      200: 'ListControlDomainInsightsByAssessmentResponse',
      480: 'ValidationException',
      481: 'ResourceNotFoundException',
      482: 'AccessDeniedException',
      483: 'InternalServerException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists analytics data for control domains within a specified active assessment.</p> <note> <p>A control domain is listed only if at least one of the controls within that domain collected evidence on the <code>lastUpdated</code> date of <code>controlDomainInsights</code>. If this condition isn’t met, no data is listed for that domain.</p> </note>',
      operationId: 'ListControlDomainInsightsByAssessment',
    },
  })
  .get('/insights/controls#controlDomainId', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: InsightsModel.ListControlInsightsByControlDomainQuery,
    headers: InsightsModel.ListControlInsightsByControlDomainHeaders,
    response: {
      200: 'ListControlInsightsByControlDomainResponse',
      480: 'ResourceNotFoundException',
      481: 'AccessDeniedException',
      482: 'InternalServerException',
      483: 'ValidationException',
    },
    detail: {
      tags: [],
      description:
        '<p>Lists the latest analytics data for controls within a specific control domain across all active assessments.</p> <note> <p>Control insights are listed only if the control belongs to the control domain that was specified and the control collected evidence on the <code>lastUpdated</code> date of <code>controlInsightsMetadata</code>. If neither of these conditions are met, no data is listed for that control. </p> </note>',
      operationId: 'ListControlInsightsByControlDomain',
    },
  })
