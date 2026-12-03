import { Elysia } from 'elysia'
import {
  AuthorizationErrorExceptionSchema,
  CustomerAgentInfoSchema,
  CustomerAgentlessCollectorInfoSchema,
  CustomerConnectorInfoSchema,
  CustomerMeCollectorInfoSchema,
  GetDiscoverySummaryRequestSchema,
  GetDiscoverySummaryResponseSchema,
  HomeRegionNotSetExceptionSchema,
  IntegerSchema,
  InvalidParameterExceptionSchema,
  InvalidParameterValueExceptionSchema,
  LongSchema,
  ServerInternalErrorExceptionSchema,
} from '../../components/schemas'
import { XAmzTargetAwsposeidonserviceV20151101GetdiscoverysummaryModel } from './model'

export const xAmzTargetAwsposeidonserviceV20151101Getdiscoverysummary = new Elysia()
  .model({
    AuthorizationErrorException: AuthorizationErrorExceptionSchema,
    CustomerAgentInfo: CustomerAgentInfoSchema,
    CustomerAgentlessCollectorInfo: CustomerAgentlessCollectorInfoSchema,
    CustomerConnectorInfo: CustomerConnectorInfoSchema,
    CustomerMeCollectorInfo: CustomerMeCollectorInfoSchema,
    GetDiscoverySummaryRequest: GetDiscoverySummaryRequestSchema,
    GetDiscoverySummaryResponse: GetDiscoverySummaryResponseSchema,
    HomeRegionNotSetException: HomeRegionNotSetExceptionSchema,
    Integer: IntegerSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    InvalidParameterValueException: InvalidParameterValueExceptionSchema,
    Long: LongSchema,
    ServerInternalErrorException: ServerInternalErrorExceptionSchema,
  })
  .post(
    '/#X-Amz-Target=AWSPoseidonService_V2015_11_01.GetDiscoverySummary',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAwsposeidonserviceV20151101GetdiscoverysummaryModel.GetDiscoverySummaryHeaders,
      body: 'GetDiscoverySummaryRequest',
      response: {
        200: 'GetDiscoverySummaryResponse',
        480: 'AuthorizationErrorException',
        481: 'InvalidParameterException',
        482: 'InvalidParameterValueException',
        483: 'ServerInternalErrorException',
        484: 'HomeRegionNotSetException',
      },
      detail: {
        tags: [],
        description:
          '<p>Retrieves a short summary of discovered assets.</p> <p>This API operation takes no request parameters and is called as is at the command prompt as shown in the example.</p>',
        operationId: 'GetDiscoverySummary',
      },
    },
  )
