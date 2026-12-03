import { Elysia } from 'elysia'
import {
  ConformancePackComplianceSummarySchema,
  ConformancePackComplianceSummaryListSchema,
  ConformancePackComplianceTypeSchema,
  ConformancePackNameSchema,
  ConformancePackNamesToSummarizeListSchema,
  GetConformancePackComplianceSummaryRequestSchema,
  GetConformancePackComplianceSummaryResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  NextTokenSchema,
  NoSuchConformancePackExceptionSchema,
  PageSizeLimitSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetconformancepackcompliancesummaryModel } from './model'

export const xAmzTargetStarlingdoveserviceGetconformancepackcompliancesummary = new Elysia()
  .model({
    ConformancePackComplianceSummary: ConformancePackComplianceSummarySchema,
    ConformancePackComplianceSummaryList: ConformancePackComplianceSummaryListSchema,
    ConformancePackComplianceType: ConformancePackComplianceTypeSchema,
    ConformancePackName: ConformancePackNameSchema,
    ConformancePackNamesToSummarizeList: ConformancePackNamesToSummarizeListSchema,
    GetConformancePackComplianceSummaryRequest: GetConformancePackComplianceSummaryRequestSchema,
    GetConformancePackComplianceSummaryResponse: GetConformancePackComplianceSummaryResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    NextToken: NextTokenSchema,
    NoSuchConformancePackException: NoSuchConformancePackExceptionSchema,
    PageSizeLimit: PageSizeLimitSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.GetConformancePackComplianceSummary',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceGetconformancepackcompliancesummaryModel.GetConformancePackComplianceSummaryQuery,
      headers:
        XAmzTargetStarlingdoveserviceGetconformancepackcompliancesummaryModel.GetConformancePackComplianceSummaryHeaders,
      body: 'GetConformancePackComplianceSummaryRequest',
      response: {
        200: 'GetConformancePackComplianceSummaryResponse',
        480: 'NoSuchConformancePackException',
        481: 'InvalidLimitException',
        482: 'InvalidNextTokenException',
      },
      detail: {
        tags: [],
        description:
          'Returns compliance details for the conformance pack based on the cumulative compliance results of all the rules in that conformance pack.',
        operationId: 'GetConformancePackComplianceSummary',
      },
    },
  )
