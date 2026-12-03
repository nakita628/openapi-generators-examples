import { Elysia } from 'elysia'
import {
  AccountIdSchema,
  AggregationAuthorizationSchema,
  AggregationAuthorizationListSchema,
  AwsRegionSchema,
  DateSchema,
  DescribeAggregationAuthorizationsRequestSchema,
  DescribeAggregationAuthorizationsResponseSchema,
  InvalidLimitExceptionSchema,
  InvalidNextTokenExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LimitSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetStarlingdoveserviceDescribeaggregationauthorizationsModel } from './model'

export const xAmzTargetStarlingdoveserviceDescribeaggregationauthorizations = new Elysia()
  .model({
    AccountId: AccountIdSchema,
    AggregationAuthorization: AggregationAuthorizationSchema,
    AggregationAuthorizationList: AggregationAuthorizationListSchema,
    AwsRegion: AwsRegionSchema,
    Date: DateSchema,
    DescribeAggregationAuthorizationsRequest: DescribeAggregationAuthorizationsRequestSchema,
    DescribeAggregationAuthorizationsResponse: DescribeAggregationAuthorizationsResponseSchema,
    InvalidLimitException: InvalidLimitExceptionSchema,
    InvalidNextTokenException: InvalidNextTokenExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Limit: LimitSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=StarlingDoveService.DescribeAggregationAuthorizations',
    ({ query, headers, body }) => { throw new Error('Not implemented') },
    {
      query:
        XAmzTargetStarlingdoveserviceDescribeaggregationauthorizationsModel.DescribeAggregationAuthorizationsQuery,
      headers:
        XAmzTargetStarlingdoveserviceDescribeaggregationauthorizationsModel.DescribeAggregationAuthorizationsHeaders,
      body: 'DescribeAggregationAuthorizationsRequest',
      response: {
        200: 'DescribeAggregationAuthorizationsResponse',
        480: 'InvalidParameterValueException',
        481: 'InvalidNextTokenException',
        482: 'InvalidLimitException',
      },
      detail: {
        tags: [],
        description:
          'Returns a list of authorizations granted to various aggregator accounts and regions.',
        operationId: 'DescribeAggregationAuthorizations',
      },
    },
  )
