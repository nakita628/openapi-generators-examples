import { Elysia } from 'elysia'
import {
  AggregatedSourceStatusSchema,
  AggregatedSourceStatusListSchema,
  AggregatedSourceStatusTypeSchema,
  AggregatedSourceStatusTypeListSchema,
  AggregatedSourceTypeSchema,
  AwsRegionSchema,
  ConfigurationAggregatorNameSchema,
  DateSchema,
  DescribeConfigurationAggregatorSourcesStatusRequestSchema,
  DescribeConfigurationAggregatorSourcesStatusResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsourcesstatusModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsourcesstatus =
  new Elysia()
    .model({
      AggregatedSourceStatus: AggregatedSourceStatusSchema,
      AggregatedSourceStatusList: AggregatedSourceStatusListSchema,
      AggregatedSourceStatusType: AggregatedSourceStatusTypeSchema,
      AggregatedSourceStatusTypeList: AggregatedSourceStatusTypeListSchema,
      AggregatedSourceType: AggregatedSourceTypeSchema,
      AwsRegion: AwsRegionSchema,
      ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
      Date: DateSchema,
      DescribeConfigurationAggregatorSourcesStatusRequest:
        DescribeConfigurationAggregatorSourcesStatusRequestSchema,
      DescribeConfigurationAggregatorSourcesStatusResponse:
        DescribeConfigurationAggregatorSourcesStatusResponseSchema,
      InvalidLimitException: InvalidLimitExceptionSchema,
      InvalidNextTokenException: InvalidNextTokenExceptionSchema,
      InvalidParameterValueException: InvalidParameterValueExceptionSchema,
      Limit: LimitSchema,
      NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
      String: StringSchema,
    })
    .post(
      '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregatorSourcesStatus',
      ({ query, headers, body }) => { throw new Error('Not implemented') },
      {
        query:
          XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsourcesstatusModel.DescribeConfigurationAggregatorSourcesStatusQuery,
        headers:
          XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsourcesstatusModel.DescribeConfigurationAggregatorSourcesStatusHeaders,
        body: 'DescribeConfigurationAggregatorSourcesStatusRequest',
        response: {
          200: 'DescribeConfigurationAggregatorSourcesStatusResponse',
          480: 'InvalidParameterValueException',
          481: 'NoSuchConfigurationAggregatorException',
          482: 'InvalidNextTokenException',
          483: 'InvalidLimitException',
        },
        detail: {
          tags: [],
          description:
            'Returns status information for sources within an aggregator. The status includes information about the last time Config verified authorization between the source account and an aggregator account. In case of a failure, the status contains the related error code or message. ',
          operationId: 'DescribeConfigurationAggregatorSourcesStatus',
        },
      },
    )
