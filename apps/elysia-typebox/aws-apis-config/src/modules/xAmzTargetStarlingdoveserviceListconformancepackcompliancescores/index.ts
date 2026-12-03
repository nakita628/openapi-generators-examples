import { Elysia } from 'elysia'
import {
  ComplianceScoreSchema,
  ConformancePackComplianceScoreSchema,
  ConformancePackComplianceScoresSchema,
  ConformancePackComplianceScoresFiltersSchema,
  ConformancePackNameSchema,
  ConformancePackNameFilterSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LastUpdatedTimeSchema,
  ListConformancePackComplianceScoresRequestSchema,
  ListConformancePackComplianceScoresResponseSchema,
  NextTokenSchema,
  PageSizeLimitSchema,
  SortBySchema,
  SortOrderSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel } from './model'

export const xAmzTargetStarlingdoveserviceListconformancepackcompliancescores = new Elysia()
  .model({
    ComplianceScore: ComplianceScoreSchema,
    ConformancePackComplianceScore: ConformancePackComplianceScoreSchema,
    ConformancePackComplianceScores: ConformancePackComplianceScoresSchema,
    ConformancePackComplianceScoresFilters: ConformancePackComplianceScoresFiltersSchema,
    ConformancePackName: ConformancePackNameSchema,
    ConformancePackNameFilter: ConformancePackNameFilterSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    LastUpdatedTime: LastUpdatedTimeSchema,
    ListConformancePackComplianceScoresRequest: ListConformancePackComplianceScoresRequestSchema,
    ListConformancePackComplianceScoresResponse: ListConformancePackComplianceScoresResponseSchema,
    NextToken: NextTokenSchema,
    PageSizeLimit: PageSizeLimitSchema,
    SortBy: SortBySchema,
    SortOrder: SortOrderSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.ListConformancePackComplianceScores',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel.ListConformancePackComplianceScoresQuery,
      headers:
        XAmzTargetStarlingdoveserviceListconformancepackcompliancescoresModel.ListConformancePackComplianceScoresHeaders,
      body: 'ListConformancePackComplianceScoresRequest',
      response: {
        200: 'ListConformancePackComplianceScoresResponse',
        480: 'InvalidParameterValueException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          '<p>Returns a list of conformance pack compliance scores. A compliance score is the percentage of the number of compliant rule-resource combinations in a conformance pack compared to the number of total possible rule-resource combinations in the conformance pack. This metric provides you with a high-level view of the compliance state of your conformance packs. You can use it to identify, investigate, and understand the level of compliance in your conformance packs.</p> <note> <p>Conformance packs with no evaluation results will have a compliance score of <code>INSUFFICIENT_DATA</code>.</p> </note>',
        operationId: 'ListConformancePackComplianceScores',
      },
    },
  )
