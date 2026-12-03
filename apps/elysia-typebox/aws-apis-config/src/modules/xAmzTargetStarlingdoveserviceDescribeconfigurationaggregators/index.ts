import { Elysia } from 'elysia'
import {
  AccountAggregationSourceSchema,
  AccountAggregationSourceAccountListSchema,
  AccountAggregationSourceListSchema,
  AccountIdSchema,
  AggregatorRegionListSchema,
  BooleanSchema,
  ConfigurationAggregatorSchema,
  ConfigurationAggregatorArnSchema,
  ConfigurationAggregatorListSchema,
  ConfigurationAggregatorNameSchema,
  ConfigurationAggregatorNameListSchema,
  DateSchema,
  DescribeConfigurationAggregatorsRequestSchema,
  DescribeConfigurationAggregatorsResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  NoSuchConfigurationAggregatorExceptionSchema,
  OrganizationAggregationSourceSchema,
  StringSchema,
  StringWithCharLimit256Schema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeconfigurationaggregators = new Elysia()
  .model({
    AccountAggregationSource: AccountAggregationSourceSchema,
    AccountAggregationSourceAccountList: AccountAggregationSourceAccountListSchema,
    AccountAggregationSourceList: AccountAggregationSourceListSchema,
    AccountId: AccountIdSchema,
    AggregatorRegionList: AggregatorRegionListSchema,
    Boolean: BooleanSchema,
    ConfigurationAggregator: ConfigurationAggregatorSchema,
    ConfigurationAggregatorArn: ConfigurationAggregatorArnSchema,
    ConfigurationAggregatorList: ConfigurationAggregatorListSchema,
    ConfigurationAggregatorName: ConfigurationAggregatorNameSchema,
    ConfigurationAggregatorNameList: ConfigurationAggregatorNameListSchema,
    Date: DateSchema,
    DescribeConfigurationAggregatorsRequest: DescribeConfigurationAggregatorsRequestSchema,
    DescribeConfigurationAggregatorsResponse: DescribeConfigurationAggregatorsResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Limit: LimitSchema,
    NoSuchConfigurationAggregatorException: NoSuchConfigurationAggregatorExceptionSchema,
    OrganizationAggregationSource: OrganizationAggregationSourceSchema,
    String: StringSchema,
    StringWithCharLimit256: StringWithCharLimit256Schema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeConfigurationAggregators',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsModel.DescribeConfigurationAggregatorsQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeconfigurationaggregatorsModel.DescribeConfigurationAggregatorsHeaders,
      body: 'DescribeConfigurationAggregatorsRequest',
      response: {
        200: 'DescribeConfigurationAggregatorsResponse',
        480: 'InvalidParameterValueException',
        481: 'NoSuchConfigurationAggregatorException',
        482: 'InvalidNextTokenException',
        483: 'InvalidLimitException',
      },
      detail: {
        tags: [],
        description:
          'Returns the details of one or more configuration aggregators. If the configuration aggregator is not specified, this action returns the details for all the configuration aggregators associated with the account. ',
        operationId: 'DescribeConfigurationAggregators',
      },
    },
  )
