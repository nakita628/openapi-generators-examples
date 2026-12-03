import { Elysia } from 'elysia'
import {
  ComplianceFilterValueSchema,
  ComplianceQueryOperatorTypeSchema,
  ComplianceStringFilterSchema,
  ComplianceStringFilterKeySchema,
  ComplianceStringFilterListSchema,
  ComplianceStringFilterValueListSchema,
  ComplianceSummaryCountSchema,
  ComplianceSummaryItemSchema,
  ComplianceSummaryItemListSchema,
  ComplianceTypeNameSchema,
  CompliantSummarySchema,
  InternalServerErrorSchema,
  InvalidFilterSchema,
  InvalidNextTokenSchema,
  ListComplianceSummariesRequestSchema,
  ListComplianceSummariesResultSchema,
  MaxResultsSchema,
  NextTokenSchema,
  NonCompliantSummarySchema,
  SeveritySummarySchema,
} from '../../components/schemas'
import { XAmzTargetAmazonssmListcompliancesummariesModel } from './model'

export const xAmzTargetAmazonssmListcompliancesummaries = new Elysia()
  .model({
    ComplianceFilterValue: ComplianceFilterValueSchema,
    ComplianceQueryOperatorType: ComplianceQueryOperatorTypeSchema,
    ComplianceStringFilter: ComplianceStringFilterSchema,
    ComplianceStringFilterKey: ComplianceStringFilterKeySchema,
    ComplianceStringFilterList: ComplianceStringFilterListSchema,
    ComplianceStringFilterValueList: ComplianceStringFilterValueListSchema,
    ComplianceSummaryCount: ComplianceSummaryCountSchema,
    ComplianceSummaryItem: ComplianceSummaryItemSchema,
    ComplianceSummaryItemList: ComplianceSummaryItemListSchema,
    ComplianceTypeName: ComplianceTypeNameSchema,
    CompliantSummary: CompliantSummarySchema,
    InternalServerError: InternalServerErrorSchema,
    InvalidFilter: InvalidFilterSchema,
    InvalidNextToken: InvalidNextTokenSchema,
    ListComplianceSummariesRequest: ListComplianceSummariesRequestSchema,
    ListComplianceSummariesResult: ListComplianceSummariesResultSchema,
    MaxResults: MaxResultsSchema,
    NextToken: NextTokenSchema,
    NonCompliantSummary: NonCompliantSummarySchema,
    SeveritySummary: SeveritySummarySchema,
  })
  .post('/#X-Amz-Target=AmazonSSM.ListComplianceSummaries', ({ query, headers, body }) => { throw new Error('Not implemented') }, {
    query: XAmzTargetAmazonssmListcompliancesummariesModel.ListComplianceSummariesQuery,
    headers: XAmzTargetAmazonssmListcompliancesummariesModel.ListComplianceSummariesHeaders,
    body: 'ListComplianceSummariesRequest',
    response: {
      200: 'ListComplianceSummariesResult',
      480: 'InvalidFilter',
      481: 'InvalidNextToken',
      482: 'InternalServerError',
    },
    detail: {
      tags: [],
      description:
        'Returns a summary count of compliant and non-compliant resources for a compliance type. For example, this call can return State Manager associations, patches, or custom compliance types according to the filter criteria that you specify.',
      operationId: 'ListComplianceSummaries',
    },
  })
