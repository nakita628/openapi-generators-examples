import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregateComplianceByConformancePackSchema,
  AggregateComplianceByConformancePackListSchema,
  AggregateConformancePackComplianceSchema,
  AggregateConformancePackComplianceFiltersSchema,
  AwsRegionSchema,
  ConfigurationAggregatorNameSchema,
  ConformancePackComplianceTypeSchema,
  ConformancePackNameSchema,
  DescribeAggregateComplianceByConformancePacksRequestSchema,
  DescribeAggregateComplianceByConformancePacksResponseSchema,
  IntegerSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  LimitSchema,
  NextTokenSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  ValidationExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconformancepacksModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconformancepacks =
  new Elysia()
    .model({
      AccountId: AccountIdSchema,
      AggregateComplianceByConformancePack: AggregateComplianceByConformancePackSchema,
      AggregateComplianceByConformancePackList: AggregateComplianceByConformancePackListSchema,
      AggregateConformancePackCompliance: AggregateConformancePackComplianceSchema,
      AggregateConformancePackComplianceFilters: AggregateConformancePackComplianceFiltersSchema,
      AwsRegion: AwsRegionSchema,
      ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
      ConformancePackComplianceType: ConformancePackComplianceTypeSchema,
      ConformancePackName: ConformancePackNameSchema,
      DescribeAggregateComplianceByConformancePacksRequest:
        DescribeAggregateComplianceByConformancePacksRequestSchema,
      DescribeAggregateComplianceByConformancePacksResponse:
        DescribeAggregateComplianceByConformancePacksResponseSchema,
      Integer: IntegerSchema,
      InvalidLimitException: InvalidLimitExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      Limit: LimitSchema,
      NextToken: NextTokenSchema,
      NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
      ValidationException: ValidationExceptionSchema,
    })
    .post(
      '/#X-Amz-Target=StarlingDoveService.DescribeAggregateComplianceByConformancePacks',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconformancepacksModel.DescribeAggregateComplianceByConformancePacksQuery,
        headers:
          XAmzTargetStarlingdoveserviceDescribeaggregatecompliancebyconformancepacksModel.DescribeAggregateComplianceByConformancePacksHeaders,
        body: 'DescribeAggregateComplianceByConformancePacksRequest',
        response: {
          200: 'DescribeAggregateComplianceByConformancePacksResponse',
          480: 'ValidationException',
          481: 'InvalidLimitException',
          482: 'InvalidNextTokenException',
          483: 'NoSuchConfigurationAggregatorException',
        },
        detail: {
          tags: [],
          description:
            '<p>Returns a list of the conformance packs and their associated compliance status with the count of compliant and noncompliant Config rules within each conformance pack. Also returns the total rule count which includes compliant rules, noncompliant rules, and rules that cannot be evaluated due to insufficient data.</p> <note> <p>The results can return an empty result page, but if you have a <code>nextToken</code>, the results are displayed on the next page.</p> </note>',
          operationId: 'DescribeAggregateComplianceByConformancePacks',
        },
      },
    )
