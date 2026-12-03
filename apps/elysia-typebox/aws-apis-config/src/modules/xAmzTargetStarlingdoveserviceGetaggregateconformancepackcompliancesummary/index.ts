import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateConformancePackComplianceCountSchema,
  AggregateConformancePackComplianceSummarySchema,
  AggregateConformancePackComplianceSummaryFiltersSchema,
  AggregateConformancePackComplianceSummaryGroupKeySchema,
  AggregateConformancePackComplianceSummaryListSchema,
  AwsRegionSchema,
  ConfigurationAggregatorNameSchema,
  GetAggregateConformancePackComplianceSummaryRequestSchema,
  GetAggregateConformancePackComplianceSummaryResponseSchema,
  IntegerSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  StringWithCharLimit256Schema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceGetaggregateconformancepackcompliancesummaryModel } from './model'

export const xAmzTargetStarlingdoveserviceGetaggregateconformancepackcompliancesummary =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      AggregateConformancePackComplianceCount: AggregateConformancePackComplianceCountSchema,
      AggregateConformancePackComplianceSummary: AggregateConformancePackComplianceSummarySchema,
      AggregateConformancePackComplianceSummaryFilters:
        AggregateConformancePackComplianceSummaryFiltersSchema,
      AggregateConformancePackComplianceSummaryGroupKey:
        AggregateConformancePackComplianceSummaryGroupKeySchema,
      AggregateConformancePackComplianceSummaryList:
        AggregateConformancePackComplianceSummaryListSchema,
      AwsRegion: AwsRegionSchema,
      ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
      GetAggregateConformancePackComplianceSummaryRequest:
        GetAggregateConformancePackComplianceSummaryRequestSchema,
      GetAggregateConformancePackComplianceSummaryResponse:
        GetAggregateConformancePackComplianceSummaryResponseSchema,
      Integer: IntegerSchema,
      InvalidLimitException: InvalidLimitExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      Limit: LimitSchema,
      NextToken: NextTokenSchema,
      NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
      StringWithCharLimit256: StringWithCharLimit256Schema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=StarlingDoveService.GetAggregateConformancePackComplianceSummary',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetStarlingdoveserviceGetaggregateconformancepackcompliancesummaryModel.GetAggregateConformancePackComplianceSummaryQuery,
        headers:
          XAmzTargetStarlingdoveserviceGetaggregateconformancepackcompliancesummaryModel.GetAggregateConformancePackComplianceSummaryHeaders,
        body: 'GetAggregateConformancePackComplianceSummaryRequest',
        response: {
          200: 'GetAggregateConformancePackComplianceSummaryResponse',
          480: 'ValidationException',
          481: 'InvalidLimitException',
          482: 'InvalidNextTokenException',
          483: 'NoSuchConfigurationAggregatorException',
        },
        detail: {
          tags: [],
          description:
            '<p>Returns the count of compliant and noncompliant conformance packs across all Amazon Web Services accounts and Amazon Web Services Regions in an aggregator. You can filter based on Amazon Web Services account ID or Amazon Web Services Region.</p> <note> <p>The results can return an empty result page, but if you have a nextToken, the results are displayed on the next page.</p> </note>',
          operationId: 'GetAggregateConformancePackComplianceSummary',
        },
      },
    )
